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
//       {skill, level, q, kind: 'number' | 'fraction' | 'expr' | 'code', answer (as it reads), steps: [line],
//        value, dp, unit (a number);  frac: {n, d} (a fraction);  value, base 2 | 16, width (a code:
//        a binary or hex pattern, width the bits asked for or 0);  v (which form), g (the givens)}
//   U.drill.grade(text, problem) -> {state: 'right' | 'wrong' | 'empty' | 'unreadable' | 'lowest' | 'decimal' | 'form', unit?, prefix?, say?}
//       a number is right to the places the question asks for (U.cards.gradeTyped); a fraction is
//       right in its lowest terms, proper, improper or mixed ('lowest': the right value, not yet
//       in lowest terms; 'decimal': a decimal typed where a fraction is asked for). An expression
//       (kind 'expr': {answer, key, poly, form: 'expanded' | 'factorised', linear, vars, keys}) is
//       right when it is the same polynomial in the form asked for; the same in another form is
//       'form', with what to do next in `say`. A code is right when it is the same pattern in its base
//       (spaces, 0b and 0x allowed); not a pattern at all, or short of the bits asked for, is 'form' too
//   U.drill.readExpr(text, vars?) -> {tree, poly} | {bad} | {empty}   typed algebra read, never run
//   U.drill.rng(seed) -> rand   a seeded generator, for tests
//   U.drill.sets -> [{id: 'all' | 'calculus' | 'me180', title, groups}]   the topics as the menu shows
//       them: every skill by topic; Ready for calculus, five topics of the same skills; and Ready for
//       ME180, one topic per ME180 lesson (twelve), its own skills and the older ones it uses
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
      // Only where the padded figure stands as a whole number: 5.00 becomes 5, but 35.000 stays as it is.
      var whole = new RegExp('(^|[^\\d.])' + padded.replace(/[.]/g, '\\.') + '(?![\\d])', 'g');
      if (exact < dp) steps = steps.map(function (s) { return s.replace(whole, function (all, pre) { return pre + bare; }); });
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
  skill('powers-and-roots', 'pow-sci', 'Standard form', { calc: true, hint: rule('' + TIMES + ' 10^{n} moves the decimal point n places to the right. ' + TIMES + ' 10^{' + MINUS + 'n} moves it n places to the left.') }, function (L, R) {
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
        ['A power of ' + num(-n) + ' moves the decimal point ' + n + ' ' + plural(n, 'place', 'places') + ' to the left.', num(a) + ' ' + DIV + ' ' + num(Math.pow(10, n)) + ' = ' + num(value, n + 1) + '.']);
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
      ['In series the resistances add: ' + sum + '.', 'Cover I in the triangle. V sits over R, so divide: I = V ' + DIV + ' R = ' + V + ' ' + DIV + ' ' + total + ' = ' + num(V / total, 2) + ' A.']);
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
    var xl, xc, V = R.pick([110, 230]);
    do { r = R.int(5, 60); xl = R.int(10, 120); xc = R.int(10, 120); } while (xl === xc);
    x = xl - xc; z = Math.sqrt(r * r + x * x);
    var lines = ['The net reactance is X_L ' + MINUS + ' X_C = ' + xl + ' ' + MINUS + ' ' + xc + ' = ' + num(x) + ' ' + OHM + '.', 'R² + X² = ' + (r * r) + ' + ' + (x * x) + ' = ' + (r * r + x * x) + ', so Z = ' + ROOT + (r * r + x * x) + ' = ' + num(z, 2) + ' ' + OHM + '.'];
    var given = 'A series circuit has R = ' + r + ' ' + OHM + ', X_L = ' + xl + ' ' + OHM + ' and X_C = ' + xc + ' ' + OHM;
    if (R.bool()) return number(given + '. Find its impedance.' + dpNote(2), z, { dp: 2, unit: OHM, v: 'RLC', g: { R: r, XL: xl, XC: xc } }, lines);
    return number(given + ', across ' + V + ' V. Find the current.' + dpNote(2), V / z, { dp: 2, unit: 'A', v: 'RLC-I', g: { R: r, XL: xl, XC: xc, V: V } },
      lines.concat(['Cover I in the triangle, with Z in R\'s place. V sits over Z, so divide: I = ' + V + ' ' + DIV + ' ' + num(z, 2) + ' = ' + num(V / z, 2) + ' A.']));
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
      V = R.pick([110, 230]); I = R.int(2, 40);
      return number('A single-phase load takes ' + I + ' A from ' + V + ' V at a power factor of ' + num(pf) + '. Find its true power.' + dpNote(1), V * I * pf, { dp: 1, unit: 'W', v: 'VIpf', g: { V: V, I: I, pf: pf } },
        ['P = VI cos ' + PHI + ', and cos ' + PHI + ' is the power factor.', V + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(pf) + ' = ' + num(V * I * pf, 1) + ' W.']);
    }
    if (R.bool()) {
      P = R.int(2, S - 1); var Q = Math.sqrt(S * S - P * P);
      return number('A load takes ' + S + ' kVA of apparent power and ' + P + ' kW of true power. Find its reactive power.' + dpNote(2), Q, { dp: 2, unit: 'kVAr', v: 'Q', g: { S: S, P: P } },
        ['On the power triangle S² = P² + Q², so Q = ' + ROOT + '(S² ' + MINUS + ' P²).', 'S² ' + MINUS + ' P² = ' + (S * S) + ' ' + MINUS + ' ' + (P * P) + ' = ' + (S * S - P * P) + '.', 'Q = ' + ROOT + (S * S - P * P) + ' = ' + num(Q, 2) + ' kVAr.']);
    }
    V = R.pick([110, 230]); P = R.int(2, 60) * 100;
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
      ['In delta each impedance has the full line voltage. Cover I in the triangle, with Z in R\'s place. V sits over Z, so divide: I_ph = ' + V + ' ' + DIV + ' ' + Z + ' = ' + num(V / Z, 4) + ' A.', 'I_L = ' + ROOT + '3 ' + TIMES + ' I_ph = ' + num(r3, 4) + ' ' + TIMES + ' ' + num(V / Z, 4) + ' = ' + num(V / Z * r3, 2) + ' A.']);
    return number('Three ' + Z + ' ' + OHM + ' impedances are connected in star across a ' + V + ' V three-phase supply. Find the line current.' + dpNote(2), V / r3 / Z, { dp: 2, unit: 'A', v: 'star-Z', g: { VL: V, Z: Z } },
      ['In star each impedance has the phase voltage: V_ph = ' + V + ' ' + DIV + ' ' + ROOT + '3 = ' + num(V / r3, 4) + ' V.', 'In star the line current is the phase current. Cover I in the triangle, with Z in R\'s place. V sits over Z, so divide: I_L = ' + num(V / r3, 4) + ' ' + DIV + ' ' + Z + ' = ' + num(V / r3 / Z, 2) + ' A.']);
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
  // The full-load current on a 400 V, 440 V or 115 V transformer is a three-phase sum, with √3; a
  // single-phase one is only on 230 V and below.
  skill('ac', 'tx-ratio', 'Transformer ratios', { calc: true, hint: formula('V_p ' + DIV + ' V_s = N_p ' + DIV + ' N_s = I_s ' + DIV + ' I_p.  Full-load current: I = S ' + DIV + ' V single-phase, I = S ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L) three-phase') }, function (L, R) {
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
        ['An ideal transformer passes on all its power, so the current steps the other way to the voltage: I_s ' + DIV + ' I_p = V_p ' + DIV + ' V_s.', 'I_s = I_p ' + TIMES + ' V_p ' + DIV + ' V_s = ' + I + ' ' + TIMES + ' ' + Vp + ' ' + DIV + ' ' + Vs + ' = ' + num(I * Vp / Vs, 2) + ' A.']);
    }
    var side = R.bool(), three = R.bool();
    if (three) {
      c = R.pick([[440, 115], [11000, 440], [11000, 400], [3300, 440], [6600, 440]]); Vp = c[0]; Vs = c[1];
      S = R.pick([10, 15, 25, 50, 75, 100, 200, 500]);
      var V3 = side ? Vp : Vs, I3 = S * 1000 / (RT3 * V3);
      return number('A three-phase ' + num(S) + ' kVA transformer steps ' + Vp + ' V down to ' + Vs + ' V, line to line. Find its full-load ' + (side ? 'primary' : 'secondary') + ' line current.' + dpNote(2), I3,
        { dp: 2, unit: 'A', v: side ? 'Ip-3ph' : 'Is-3ph', g: { S: S, Vp: Vp, Vs: Vs } },
        [num(S) + ' kVA = ' + num(S * 1000) + ' VA.', 'Three-phase, so use the rule I_L = S ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L).', 'I_L = ' + num(S * 1000) + ' ' + DIV + ' (' + num(RT3, 4) + ' ' + TIMES + ' ' + V3 + ') = ' + num(I3, 2) + ' A.']);
    }
    c = R.pick([[230, 24], [230, 12], [230, 110], [110, 24], [230, 48], [110, 12]]); Vp = c[0]; Vs = c[1];
    S = R.pick([0.5, 1, 2, 3, 5, 10, 15, 25, 50]);
    return number('A single-phase ' + num(S) + ' kVA transformer steps ' + Vp + ' V down to ' + Vs + ' V. Find its full-load ' + (side ? 'primary' : 'secondary') + ' current.' + dpNote(2), S * 1000 / (side ? Vp : Vs),
      { dp: 2, unit: 'A', v: side ? 'Ip' : 'Is-kVA', g: { S: S, Vp: Vp, Vs: Vs } },
      [num(S) + ' kVA = ' + num(S * 1000) + ' VA.', 'I = S ' + DIV + ' V = ' + num(S * 1000) + ' ' + DIV + ' ' + (side ? Vp : Vs) + ' = ' + num(S * 1000 / (side ? Vp : Vs), 2) + ' A.']);
  });

  // ======================================================================= ME180 maths
  // A number to n significant figures, with no padding zeros: a working line's in-between value,
  // kept long enough that the next line, done from it, still lands on the answer.
  function sig(x, n) {
    if (!x) return '0';
    var d = Math.min(12, Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(x)) + 1e-12))), t = Math.abs(round(x, d)).toFixed(d);
    if (t.indexOf('.') >= 0) t = t.replace(/0+$/, '').replace(/\.$/, '');
    return (x < 0 && Number(t) !== 0 ? MINUS : '') + t;
  }
  // At most dp places, with no padding zeros: 25 m/s, not 25.000 m/s.
  function trim(x, dp) { var v = round(x, dp); return num(v, places(v, dp)); }
  // The same in brackets when it is negative, inside a sum.
  function bs(x, n) { return x < 0 ? '(' + sig(x, n) + ')' : sig(x, n); }
  // "A" or "An" before a word or a number as it is said: an 8 Ω load, an 11 t wagon, an aluminium bar.
  function an(next, lower) {
    var s = String(next), v = /^[aeiou]/i.test(s) || /^8/.test(s) || /^1[18](?![\d.])/.test(s) || /^1[18][  ]?\d{3}(?![\d.])/.test(s);
    return (lower ? (v ? 'an ' : 'a ') : (v ? 'An ' : 'A ')) + s;
  }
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
        ['Take natural logs of both sides: ' + num(k) + 'x = ln ' + N + '.', 'ln ' + N + ' = ' + num(Math.log(N), 6) + '.', 'x = ' + num(Math.log(N), 6) + ' ' + DIV + ' ' + num(k) + ' = ' + num(x, 3) + '.']);
    }
    var a = R.pick([1.2, 1.5, 2, 3, 4, 5, 6, 7]), ln = 0, la;
    k = R.int(1, 3); N = R.int(5, 900); ln = Math.log10(N); la = Math.log10(a); x = ln / (k * la);
    var kx = (k === 1 ? '' : k) + 'x';
    return number('Solve ' + num(a) + '^{' + kx + '} = ' + N + '.' + dpNote(3), x, { dp: 3, v: 'solve', g: { a: a, k: k, N: N } },
      ['Take logs of both sides: ' + kx + ' log ' + num(a) + ' = log ' + N + '.', 'log ' + N + ' = ' + num(ln, 6) + ' and log ' + num(a) + ' = ' + num(la, 6) + '.',
        'x = ' + num(ln, 6) + ' ' + DIV + ' ' + (k === 1 ? num(la, 6) : '(' + k + ' ' + TIMES + ' ' + num(la, 6) + ')') + ' = ' + num(x, 3) + '.']);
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
  skill('me-maths', 'me-arc', 'Arc length and sector area', { calc: true, hint: formula('In degrees, take the share of a turn: arc = degrees ' + DIV + ' 360 ' + TIMES + ' ' + PI + 'd, and area = degrees ' + DIV + ' 360 ' + TIMES + ' ' + PI + 'r².  In radians: s = r' + THETA + ' and A = ½r²' + THETA) }, function (L, R) {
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
      // An angle in degrees: the share of a turn, deg ÷ 360, of the whole rim or the whole disc.
      if (R.bool()) {
        r = R.int(4, 30); s = r * th;
        var rim = 2 * Math.PI * r;
        return number('A crane jib ' + r + ' m long swings through ' + deg + DEG + '. How far does its tip travel?' + dpNote(2), s, { dp: 2, unit: 'm', v: 's', g: { r: r, th: th } },
          ['The tip runs round a circle ' + (2 * r) + ' m across. One whole turn is ' + PI + 'd = ' + PI + ' ' + TIMES + ' ' + (2 * r) + ' = ' + sig(rim, 7) + ' m.',
            'The arc is its share of a turn: s = ' + deg + ' ' + DIV + ' 360 ' + TIMES + ' ' + sig(rim, 7) + ' = ' + num(s, 2) + ' m.']);
      }
      r = R.int(5, 40) * 10; A = 0.5 * r * r * th;
      var disc = Math.PI * r * r;
      return number('A steel plate is cut as a sector of radius ' + r + ' mm with an angle of ' + deg + DEG + '. Find its area.' + dpNote(1), A, { dp: 1, unit: 'mm²', v: 'A', g: { r: r, th: th } },
        ['The whole disc is ' + PI + 'r² = ' + PI + ' ' + TIMES + ' ' + r + '² = ' + num(disc, 2) + ' mm².', 'The sector is its share of a turn: A = ' + deg + ' ' + DIV + ' 360 ' + TIMES + ' ' + num(disc, 2) + ' = ' + num(A, 1) + ' mm².']);
    }
    if (R.bool()) {
      r = R.int(5, 30) * 10; s = R.int(Math.round(r * 0.3), Math.round(r * 3)); th = s / r; A = 0.5 * r * r * th;
      return number('A sector-shaped plate has a radius of ' + r + ' mm and a curved edge ' + s + ' mm long. Find its area.' + dpNote(1), A, { dp: 1, unit: 'mm²', v: 'A-s', g: { r: r, s: s } },
        ['Find the angle from s = r' + THETA + ': ' + THETA + ' = s ' + DIV + ' r = ' + s + ' ' + DIV + ' ' + r + ' = ' + num(th, 6) + ' rad.',
          'A = ½r²' + THETA + ' = ½ ' + TIMES + ' ' + r + '² ' + TIMES + ' ' + num(th, 6) + ' = ' + num(A, 1) + ' mm².']);
    }
    deg = R.int(6, 54) * 5; th = rad(deg); A = R.int(20, 400) * 100; r = Math.sqrt(2 * A / th);
    return number('A sector with an angle of ' + deg + DEG + ' has an area of ' + A + ' mm². Find its radius.' + dpNote(1), r, { dp: 1, unit: 'mm', v: 'r-A', g: { A: A, th: th } },
      ['The sector is ' + deg + ' ' + DIV + ' 360 of a whole disc. So the whole disc is ' + A + ' ' + TIMES + ' 360 ' + DIV + ' ' + deg + ' = ' + sig(A * 360 / deg, 7) + ' mm².',
        'The whole disc is ' + PI + 'r², so r² = ' + sig(A * 360 / deg, 7) + ' ' + DIV + ' ' + PI + ' = ' + num(r * r, 1) + '.', 'r = ' + ROOT + num(r * r, 1) + ' = ' + num(r, 1) + ' mm.']);
  });
  skill('me-maths', 'me-wheel', 'A turning wheel', { calc: true, hint: formula('one turn rolls ' + PI + 'd.  turns = distance ' + DIV + ' ' + PI + 'd.  ω = v ' + DIV + ' r, in rad/s') }, function (L, R) {
    var d = R.int(40, 90) * 10, dm = d / 1000, r = dm / 2, c = Math.PI * dm, v, value;
    var once = 'One turn rolls the circumference: ' + PI + 'd = ' + PI + ' ' + TIMES + ' ' + num(dm) + ' = ' + num(c, 6) + ' m.';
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
          [once, num(km) + ' km = ' + num(km * 1000) + ' m.', 'Turns = ' + num(km * 1000) + ' ' + DIV + ' ' + num(c, 6) + ' = ' + num(value, 1) + '.']);
      }
      v = R.int(20, 300) / 10; value = v / c;
      return number('A wheel of diameter ' + d + ' mm rolls along at ' + num(v) + ' m/s. How many turns does it make each second?' + dpNote(2), value, { dp: 2, unit: 'rev/s', v: 'revps', g: { d: dm, v: v } },
        [once, 'Turns each second = ' + num(v) + ' ' + DIV + ' ' + num(c, 6) + ' = ' + num(value, 2) + ' rev/s.']);
    }
    var kmh = R.int(10, 110); v = kmh / 3.6;
    var said = 'A vehicle travels at ' + kmh + ' km/h on wheels of diameter ' + d + ' mm.', first = [kmh + ' km/h = ' + kmh + ' ' + DIV + ' 3.6 = ' + num(v, 6) + ' m/s.'];
    if (R.bool()) {
      value = v / r;
      return number(said + ' Find the angular velocity of a wheel.' + dpNote(1), value, { dp: 1, unit: 'rad/s', v: 'kmh-omega', g: { kmh: kmh, d: dm } },
        first.concat(['The radius is half the diameter: ' + num(r) + ' m.', 'ω = v ' + DIV + ' r = ' + num(v, 6) + ' ' + DIV + ' ' + num(r) + ' = ' + num(value, 1) + ' rad/s.']));
    }
    value = v / c * 60;
    return number(said + ' How many turns does a wheel make each minute?' + dpNote(1), value, { dp: 1, unit: 'rev/min', v: 'kmh-rpm', g: { kmh: kmh, d: dm } },
      first.concat([once, 'Turns each second = ' + num(v, 6) + ' ' + DIV + ' ' + num(c, 6) + ' = ' + num(v / c, 6) + '.', 'Times 60 gives ' + num(value, 1) + ' rev/min.']));
  });
  skill('me-maths', 'me-sine-rule', 'The sine rule', { calc: true, hint: formula('a ' + DIV + ' sin A = b ' + DIV + ' sin B = c ' + DIV + ' sin C, where each side is named after the angle opposite it.  For an angle: sin of the angle you want = the side it faces ' + TIMES + ' sin of the known angle ' + DIV + ' the side facing the known angle') }, function (L, R) {
    var u = R.pick(['m', 'mm', 'm']), sd = u === 'mm' ? 1 : 2, A, B, C, a, b, sA, sB, sC, value;
    var len = function () { return u === 'mm' ? R.int(40, 400) : R.int(30, 400) / 10; };
    var shorter = function () { do { A = R.int(25, 115); a = len(); b = round(a * R.int(35, 90) / 100, u === 'mm' ? 0 : 1); sA = Math.sin(rad(A)); sB = b * sA / a; B = Math.asin(sB) * 180 / Math.PI; } while (b >= a || b <= 0 || 180 - A - B < 10); };
    if (L === 1) {
      do { A = R.int(20, 110); B = R.int(20, 110); } while (A + B > 160 || A === B);
      a = len(); sA = Math.sin(rad(A)); sB = Math.sin(rad(B)); value = a * sB / sA;
      return number('In triangle ABC, angle A = ' + A + DEG + ', angle B = ' + B + DEG + ' and side a = ' + num(a) + ' ' + u + '. Find side b.' + dpNote(sd), value, { dp: sd, unit: u, v: 'side', g: { A: A, B: B, a: a } },
        ['Side b faces angle B and side a faces angle A, so b ' + DIV + ' sin B = a ' + DIV + ' sin A.',
          'b = a sin B ' + DIV + ' sin A = ' + num(a) + ' ' + TIMES + ' sin ' + B + DEG + ' ' + DIV + ' sin ' + A + DEG + ' = ' + num(value, sd) + ' ' + u + '.']);
    }
    if (L === 2) {
      if (R.bool()) {
        do { A = R.int(20, 110); B = R.int(20, 110); C = 180 - A - B; } while (C < 15);
        a = len(); sA = Math.sin(rad(A)); sC = Math.sin(rad(C)); value = a * sC / sA;
        return number('In triangle ABC, angle A = ' + A + DEG + ', angle B = ' + B + DEG + ' and side a = ' + num(a) + ' ' + u + '. Find side c.' + dpNote(sd), value, { dp: sd, unit: u, v: 'side3', g: { A: A, B: B, a: a } },
          ['The angles add up to 180' + DEG + ', so C = 180' + DEG + ' ' + MINUS + ' ' + A + DEG + ' ' + MINUS + ' ' + B + DEG + ' = ' + C + DEG + '.',
            'Side c faces angle C, so c ' + DIV + ' sin C = a ' + DIV + ' sin A.', 'c = a sin C ' + DIV + ' sin A = ' + num(a) + ' ' + TIMES + ' sin ' + C + DEG + ' ' + DIV + ' sin ' + A + DEG + ' = ' + num(value, sd) + ' ' + u + '.']);
      }
      shorter(); value = B;
      return number('In triangle ABC, side a = ' + num(a) + ' ' + u + ', side b = ' + num(b) + ' ' + u + ' and angle A = ' + A + DEG + '. Find angle B.' + dpNote(1), value, { dp: 1, unit: DEG, v: 'angle', g: { a: a, b: b, A: A } },
        ['Pair them: side b faces angle B, and side a faces angle A.',
          'sin of the angle you want = the side it faces ' + TIMES + ' sin of the known angle ' + DIV + ' the side facing the known angle: sin B = ' + num(b) + ' ' + TIMES + ' sin ' + A + DEG + ' ' + DIV + ' ' + num(a) + ' = ' + num(sB, 5) + '.',
          'Undo the sin. Side b is shorter than side a, so B is acute: B = sin^{' + MINUS + '1} ' + num(sB, 5) + ' = ' + num(value, 1) + DEG + '.']);
    }
    shorter(); C = 180 - A - B; sC = Math.sin(rad(C)); value = a * sC / sA;
    return number('A triangular steel frame ABC has side a = ' + num(a) + ' ' + u + ', side b = ' + num(b) + ' ' + u + ' and angle A = ' + A + DEG + '. Find the third side, c.' + dpNote(sd), value, { dp: sd, unit: u, v: 'full', g: { a: a, b: b, A: A } },
      ['Find B first. Side b faces B and side a faces A, so sin B = ' + num(b) + ' ' + TIMES + ' sin ' + A + DEG + ' ' + DIV + ' ' + num(a) + ' = ' + num(sB, 5) + '. Undo the sin: B = ' + num(B, 4) + DEG + '.',
        'The angles add up to 180' + DEG + ': C = 180' + DEG + ' ' + MINUS + ' ' + A + DEG + ' ' + MINUS + ' ' + num(B, 4) + DEG + ' = ' + num(C, 4) + DEG + '.',
        'c = a sin C ' + DIV + ' sin A = ' + num(a) + ' ' + TIMES + ' sin ' + num(C, 4) + DEG + ' ' + DIV + ' sin ' + A + DEG + ' = ' + num(value, sd) + ' ' + u + '.']);
  });
  skill('me-maths', 'me-cos-rule', 'The cosine rule', { calc: true, hint: formula('a² = b² + c² ' + MINUS + ' 2bc cos A.  cos A = (b² + c² ' + MINUS + ' a²) ' + DIV + ' 2bc') }, function (L, R) {
    var u = R.pick(['m', 'mm', 'cm']), a, b, c, A, cA, a2, value;
    if (L === 1) {
      b = R.int(3, 40); c = R.int(3, 40); A = R.int(20, 150); cA = Math.cos(rad(A)); a2 = b * b + c * c - 2 * b * c * cA; value = Math.sqrt(a2);
      var lines = ['a² = b² + c² ' + MINUS + ' 2bc cos A = ' + (b * b) + ' + ' + (c * c) + ' ' + MINUS + ' 2 ' + TIMES + ' ' + b + ' ' + TIMES + ' ' + c + ' ' + TIMES + ' cos ' + A + DEG + ' = ' + trim(a2, 3) + '.',
        'a = ' + ROOT + trim(a2, 3) + ' = ' + num(value, 2) + ' ' + u + '.'];
      if (A > 90) lines.unshift('A is obtuse: cos ' + A + DEG + ' = ' + num(cA, 4) + ', so the last term adds on.');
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
      'R² = ' + P + '² + ' + Q + '² ' + MINUS + ' 2 ' + TIMES + ' ' + P + ' ' + TIMES + ' ' + Q + ' ' + TIMES + ' cos ' + inner + DEG + ' = ' + (P * P) + ' + ' + (Q * Q) + ' ' + MINUS + ' ' + (2 * P * Q) + ' ' + TIMES + ' cos ' + inner + DEG + ' = ' + trim(R2, 2) + '.',
      'R = ' + ROOT + trim(R2, 2) + ' = ' + num(Rs, askAngle ? 3 : 1) + ' ' + un + '.'];
    if (!askAngle) return number(said + ' Find the size of ' + (volts ? 'their sum.' : 'the resultant force.') + dpNote(1), Rs, { dp: 1, unit: un, v: 'res', g: { P: P, Q: Q, phi: phi } }, steps);
    var sI = Math.sin(rad(inner)), sa = Q * sI / Rs, alpha = Math.atan2(Q * Math.sin(rad(phi)), P + Q * Math.cos(rad(phi))) * 180 / Math.PI;
    steps.push('Then the sine rule for the angle. α faces the ' + Q + ' ' + un + ' side, and R faces the ' + inner + DEG + ' angle, so sin α = ' + Q + ' ' + TIMES + ' sin ' + inner + DEG + ' ' + DIV + ' ' + num(Rs, 3) + ' = ' + num(sa, 5) + '.',
      'Undo the sin: α = sin^{' + MINUS + '1} ' + num(sa, 5) + ' = ' + num(alpha, 1) + DEG + '.');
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
      lines = ['In metres it is ' + num(l / 1000) + ' m by ' + num(w / 1000) + ' m by ' + num(h / 1000) + ' m.', 'V = lwh = ' + num(l / 1000) + ' ' + TIMES + ' ' + num(w / 1000) + ' ' + TIMES + ' ' + num(h / 1000) + ' = ' + sig(V, 6) + ' m³.'];
    } else if (shape === 'cyl') {
      d = R.int(2, 12) * 10; l = R.int(20, 150) * 10; r = d / 2000; V = Math.PI * r * r * l / 1000;
      said = (mat[0] === 'aluminium' ? 'An ' : 'A ') + mat[0] + ' shaft has a diameter of ' + d + ' mm and a length of ' + l + ' mm.';
      lines = ['In metres the radius is ' + num(r) + ' m and the length ' + num(l / 1000) + ' m.', 'V = ' + PI + 'r²h = ' + PI + ' ' + TIMES + ' ' + num(r) + '² ' + TIMES + ' ' + num(l / 1000) + ' = ' + sig(V, 6) + ' m³.'];
    } else {
      d = R.int(5, 20) * 10; r = d / 2000; V = 4 / 3 * Math.PI * r * r * r;
      said = (mat[0] === 'aluminium' ? 'An ' : 'A ') + mat[0] + ' ball has a diameter of ' + d + ' mm.';
      lines = ['In metres the radius is ' + num(r) + ' m.', 'V = 4/3 ' + PI + 'r³ = 4 ' + DIV + ' 3 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(r) + '³ = ' + sig(V, 6) + ' m³.'];
    }
    value = V * mat[1];
    var dp = value < 10 ? 3 : 2;
    return number(said + ' Taking ' + mat[0] + ' as ' + mat[1] + ' kg/m³, find its mass.' + dpNote(dp), value, { dp: dp, unit: 'kg', v: shape + '-m', g: { shape: shape, V: V, rho: mat[1], l: l, w: w, h: h, d: d } },
      lines.concat(['Mass = density ' + TIMES + ' volume = ' + mat[1] + ' ' + TIMES + ' ' + sig(V, 6) + ' = ' + num(value, dp) + ' kg.']));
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
  skill('me-maths', 'me-diff-exp', 'Differentiating exponentials and sine waves', { calc: true, keys: [MINUS], hint: formula('the slope of ae^{kt} is ake^{kt}.  The slope of a sin kt is ak cos kt.  The slope of a cos kt is ' + MINUS + 'ak sin kt.  kt in radians') }, function (L, R) {
    var kk = function (k) { return k === 1 ? '' : k === -1 ? MINUS : num(k); };
    var C = R.pick([['v', 'V', 'dv/dt', 'V/s', 'A voltage changes as'], ['i', 'A', 'di/dt', 'A/s', 'A current changes as'], ['x', 'm', 'dx/dt', 'm/s', 'A slider moves so that its position is']]);
    var a, k, t, value, e, cs, sn, b, c;
    if (L === 1) {
      t = R.int(1, 20) / 10; a = R.int(2, 20);
      if (R.bool()) {
        k = R.pick([2, 3, 0.5, 1.5, -1, -2, -0.5, -3]); e = Math.exp(k * t); value = a * k * e;
        return number(C[4] + ' ' + nb(C[0] + ' = ' + a + 'e^{' + kk(k) + 't}') + ' ' + C[1] + ', with t in seconds. Find ' + C[2] + ' when t = ' + num(t) + ' s.' + dpNote(2), value, { dp: 2, unit: C[3], v: 'exp', g: { terms: [['e', a, k]], t: t, order: 1 } },
          ['The slope of ae^{kt} is ake^{kt}: ' + C[2] + ' = ' + a + ' ' + TIMES + ' ' + br(k) + 'e^{' + kk(k) + 't} = ' + num(a * k) + 'e^{' + kk(k) + 't}.',
            'At t = ' + num(t) + ': ' + num(a * k) + ' ' + TIMES + ' e^{' + num(k * t) + '} = ' + num(a * k) + ' ' + TIMES + ' ' + sig(e, 6) + ' = ' + num(value, 2) + ' ' + C[3] + '.']);
      }
      k = R.int(2, 10); cs = Math.cos(k * t); value = a * k * cs;
      return number(C[4] + ' ' + nb(C[0] + ' = ' + a + ' sin ' + k + 't') + ' ' + C[1] + ', with t in seconds. Find ' + C[2] + ' when t = ' + num(t) + ' s.' + dpNote(2), value, { dp: 2, unit: C[3], v: 'sin', g: { terms: [['sin', a, k]], t: t, order: 1 } },
        ['The slope of a sin kt is ak cos kt: ' + C[2] + ' = ' + num(a * k) + ' cos ' + k + 't.',
          'Set the calculator to RAD. At t = ' + num(t) + ': ' + num(a * k) + ' cos ' + num(k * t) + ' = ' + num(a * k) + ' ' + TIMES + ' ' + bs(cs, 6) + ' = ' + num(value, 2) + ' ' + C[3] + '.']);
    }
    if (L === 2) {
      if (R.bool()) {
        var V = R.pick([6, 8, 9, 12, 24, 48]); k = R.pick([0.25, 0.5, 1, 2, 4, 5]); t = R.int(1, Math.min(30, Math.round(25 / k))) / 10; e = Math.exp(-k * t); value = V * k * e;
        return number('A capacitor charges so that its voltage is ' + nb('v = ' + V + '(1 ' + MINUS + ' e^{' + kk(-k) + 't})') + ' V, with t in seconds. Find how fast the voltage is rising, dv/dt, when t = ' + num(t) + ' s.' + dpNote(2), value,
          { dp: 2, unit: 'V/s', v: 'charge', g: { terms: [['e', -V, -k]], t: t, order: 1 } },
          ['Multiply out the bracket: v = ' + V + ' ' + MINUS + ' ' + V + 'e^{' + kk(-k) + 't}.',
            'The ' + V + ' on its own goes. The slope of ' + MINUS + V + 'e^{' + kk(-k) + 't} is ' + MINUS + V + ' ' + TIMES + ' (' + num(-k) + ')e^{' + kk(-k) + 't} = ' + num(V * k) + 'e^{' + kk(-k) + 't}.',
            'At t = ' + num(t) + ': ' + num(V * k) + ' ' + TIMES + ' e^{' + num(-k * t) + '} = ' + num(V * k) + ' ' + TIMES + ' ' + sig(e, 6) + ' = ' + num(value, 2) + ' V/s.']);
      }
      a = R.int(2, 30); k = R.int(2, 10); t = R.int(1, 15) / 10; sn = Math.sin(k * t); value = -a * k * sn;
      return number('A piston moves so that its position is ' + nb('x = ' + a + ' cos ' + k + 't') + ' cm, with t in seconds. Find its velocity, dx/dt, in cm/s when t = ' + num(t) + ' s.' + dpNote(2), value,
        { dp: 2, unit: 'cm/s', v: 'cos', g: { terms: [['cos', a, k]], t: t, order: 1 } },
        ['The slope of a cos kt is ' + MINUS + 'ak sin kt: dx/dt = ' + MINUS + num(a * k) + ' sin ' + k + 't.',
          'Set the calculator to RAD. At t = ' + num(t) + ': ' + MINUS + num(a * k) + ' ' + TIMES + ' sin ' + num(k * t) + ' = ' + MINUS + num(a * k) + ' ' + TIMES + ' ' + bs(sn, 6) + ' = ' + num(value, 2) + ' cm/s.']);
    }
    if (R.bool()) {
      a = R.int(2, 12); k = R.pick([-0.5, -1, -2, -3, 0.5]); b = R.int(2, 15); c = R.int(2, 8); t = R.int(1, 15) / 10;
      e = Math.exp(k * t); cs = Math.cos(c * t); value = a * k * e + b * c * cs;
      return number('A current changes as ' + nb('i = ' + a + 'e^{' + kk(k) + 't} + ' + b + ' sin ' + c + 't') + ' A, with t in seconds. Find di/dt when t = ' + num(t) + ' s.' + dpNote(2), value,
        { dp: 2, unit: 'A/s', v: 'sum', g: { terms: [['e', a, k], ['sin', b, c]], t: t, order: 1 } },
        ['Differentiate each part: di/dt = ' + num(a * k) + 'e^{' + kk(k) + 't} + ' + num(b * c) + ' cos ' + c + 't.',
          'Set the calculator to RAD. At t = ' + num(t) + ': e^{' + num(k * t) + '} = ' + sig(e, 6) + ' and cos ' + num(c * t) + ' = ' + sig(cs, 6) + '.',
          'di/dt = ' + num(a * k) + ' ' + TIMES + ' ' + sig(e, 6) + ' + ' + num(b * c) + ' ' + TIMES + ' ' + bs(cs, 6) + ' = ' + num(value, 2) + ' A/s.']);
    }
    a = R.int(2, 20) / 100; k = R.int(5, 30); t = R.int(1, 50) / 100; sn = Math.sin(k * t); value = -a * k * k * sn;
    return number('A part vibrates so that its position is ' + nb('x = ' + num(a) + ' sin ' + k + 't') + ' m, with t in seconds. Find its acceleration when t = ' + num(t) + ' s.' + dpNote(2), value,
      { dp: 2, unit: 'm/s²', v: 'accel', g: { terms: [['sin', a, k]], t: t, order: 2 } },
      ['Differentiate once for the velocity: dx/dt = ' + num(a * k) + ' cos ' + k + 't.', 'Differentiate again for the acceleration: d²x/dt² = ' + MINUS + num(a * k * k) + ' sin ' + k + 't.',
        'Set the calculator to RAD. At t = ' + num(t) + ': ' + MINUS + num(a * k * k) + ' ' + TIMES + ' sin ' + num(k * t) + ' = ' + MINUS + num(a * k * k) + ' ' + TIMES + ' ' + bs(sn, 6) + ' = ' + num(value, 2) + ' m/s².']);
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
    var C = R.pick([['v', 'm/s', 's', 'm', 'A body moves with velocity', 'its displacement'], ['a', 'm/s²', 'v', 'm/s', 'A body accelerates at', 'its velocity'], ['i', 'A', 'q', 'C', 'The current into a capacitor is', 'the charge on it']]);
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
          'F_' + part + ' = ' + num(F) + ' ' + TIMES + ' ' + fn + ' ' + th + DEG + ' = ' + num(F) + ' ' + TIMES + ' ' + sig(c, 6) + ' = ' + num(val, 2) + ' kN.']);
    }
    if (L === 2) {
      do { th = R.int(19, 71) * 5; } while (th % 90 === 0);
      F = R.int(20, 150) / 10; c = trig(th); val = F * c;
      var way = part === 'x' ? (val < 0 ? 'to the left' : 'to the right') : (val < 0 ? 'downwards' : 'upwards');
      return number('A force of ' + num(F) + ' kN acts at ' + th + DEG + ', measured anticlockwise from the positive x direction. Find its ' + part + ' part, with its sign.' + dpNote(2), val, { dp: 2, unit: 'kN', v: part, g: { forces: [[F, th]] } },
        ['F_' + part + ' = F ' + fn + ' ' + THETA + ' = ' + num(F) + ' ' + TIMES + ' ' + fn + ' ' + th + DEG + ' = ' + num(F) + ' ' + TIMES + ' ' + bs(c, 6) + ' = ' + num(val, 2) + ' kN.',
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
    else steps.push('R_B = ' + num(mA) + ' ' + DIV + ' ' + num(span) + ' = ' + trim(RB, 4) + ' kN.', 'The reactions add up to the total load of ' + num(total) + ' kN, so R_A = ' + num(total) + ' ' + MINUS + ' ' + trim(RB, 4) + ' = ' + num(RA, 2) + ' kN.');
    return number(said, want === 'B' ? RB : RA, { dp: 2, unit: 'kN', v: want, g: g }, steps);
  });
  skill('me-mech', 'me-stress', 'Stress, strain and extension', { calc: true, hint: formula('stress ' + String.fromCharCode(963) + ' = F ' + DIV + ' A, and N ' + DIV + ' mm² gives MPa.  strain ' + String.fromCharCode(949) + ' = ' + String.fromCharCode(963) + ' ' + DIV + ' E, with E in MPa: 1 GPa = 1000 MPa.  extension = ' + String.fromCharCode(949) + ' ' + TIMES + ' original length') }, function (L, R) {
    var SG = String.fromCharCode(963), EP = String.fromCharCode(949);
    var sci = function (x) { var e = Math.floor(Math.log10(x) + 1e-12), m = x / Math.pow(10, e); return num(m, 3) + ' ' + TIMES + ' 10^{' + (e < 0 ? MINUS : '') + Math.abs(e) + '}'; };
    var MAT = [['steel', 200], ['steel', 210], ['aluminium alloy', 70], ['brass', 100], ['copper', 120]];
    var F, A, d, s;
    if (L === 1) {
      do { F = R.int(5, 120); A = R.int(4, 80) * 25; s = F * 1000 / A; } while (s < 15 || s > 250);
      return number('A tie carries a pull of ' + F + ' kN. Its cross-section is ' + A + ' mm². Find the stress in it, in MPa.' + dpNote(1), s, { dp: 1, unit: 'MPa', v: 'area', g: { F: F, A: A } },
        [F + ' kN = ' + (F * 1000) + ' N.', 'N ' + DIV + ' mm² gives MPa: ' + SG + ' = F ' + DIV + ' A = ' + (F * 1000) + ' ' + DIV + ' ' + A + ' = ' + num(s, 1) + ' MPa.']);
    }
    if (L === 2 && R.bool()) {
      do { F = R.int(5, 150); d = R.int(8, 40); A = Math.PI * d * d / 4; s = F * 1000 / A; } while (s < 15 || s > 250);
      return number('A round bar ' + d + ' mm across carries a pull of ' + F + ' kN. Find the stress in it, in MPa.' + dpNote(1), s, { dp: 1, unit: 'MPa', v: 'dia', g: { F: F, d: d } },
        ['Halve the diameter: r = ' + num(d / 2) + ' mm. A = ' + PI + 'r² = ' + PI + ' ' + TIMES + ' ' + num(d / 2) + '² = ' + num(A, 2) + ' mm².',
          F + ' kN = ' + (F * 1000) + ' N, and N ' + DIV + ' mm² gives MPa: ' + SG + ' = F ' + DIV + ' A = ' + (F * 1000) + ' ' + DIV + ' ' + num(A, 2) + ' = ' + num(s, 1) + ' MPa.']);
    }
    var m = R.pick(MAT), E = m[1], len = R.int(2, 30) / 10, eps, dl;
    if (L === 2) {
      s = R.int(m[1] < 150 ? 4 : 8, m[1] < 150 ? 20 : 40) * 5; eps = s / (E * 1000); dl = eps * len * 1000;
      return number(an(m[0]) + ' rod ' + num(len) + ' m long is stressed to ' + s + ' MPa. Take E = ' + E + ' GPa. Find how much it stretches, in mm.' + dpNote(3), dl, { dp: 3, unit: 'mm', v: 'ext', g: { s: s, E: E, len: len } },
        ['Put E in MPa, one rung down the ladder: ' + E + ' ' + TIMES + ' 1000 = ' + grouped(String(E * 1000)) + ' MPa.', EP + ' = ' + SG + ' ' + DIV + ' E = ' + s + ' ' + DIV + ' ' + grouped(String(E * 1000)) + ' = ' + sci(eps) + '.', 'Extension = ' + EP + ' ' + TIMES + ' length = ' + sci(eps) + ' ' + TIMES + ' ' + num(len * 1000) + ' = ' + num(dl, 3) + ' mm.']);
    }
    var cap = E < 150 ? 120 : 220;
    do { F = R.int(5, 150); d = R.int(8, 40); A = Math.PI * d * d / 4; s = F * 1000 / A; } while (s < 15 || s > cap);
    eps = s / (E * 1000); dl = eps * len * 1000;
    return number(an(m[0]) + ' bar ' + d + ' mm across and ' + num(len) + ' m long carries a pull of ' + F + ' kN. Take E = ' + E + ' GPa. Find how much it stretches, in mm.' + dpNote(3), dl, { dp: 3, unit: 'mm', v: 'full', g: { F: F, d: d, E: E, len: len } },
      ['Halve the diameter: r = ' + num(d / 2) + ' mm. A = ' + PI + 'r² = ' + PI + ' ' + TIMES + ' ' + num(d / 2) + '² = ' + num(A, 2) + ' mm².', 'N ' + DIV + ' mm² gives MPa: ' + SG + ' = ' + (F * 1000) + ' ' + DIV + ' ' + num(A, 2) + ' = ' + num(s, 2) + ' MPa.',
        'Put E in MPa, one rung down the ladder: ' + E + ' GPa = ' + grouped(String(E * 1000)) + ' MPa. ' + EP + ' = ' + num(s, 2) + ' ' + DIV + ' ' + grouped(String(E * 1000)) + ' = ' + sci(eps) + '.', 'Extension = ' + sci(eps) + ' ' + TIMES + ' ' + num(len * 1000) + ' mm = ' + num(dl, 3) + ' mm.']);
  });
  skill('me-mech', 'me-rivet', 'Shear in rivets and the factor of safety', { calc: true, hint: formula(String.fromCharCode(964) + ' = F ' + DIV + ' (n ' + TIMES + ' ' + PI + 'r²) for n rivets in single shear, with r half the diameter.  N ' + DIV + ' mm² gives MPa.  factor of safety = ultimate shear strength ' + DIV + ' working stress') }, function (L, R) {
    var TAU = String.fromCharCode(964), F, A, n, d, t;
    if (L === 1) {
      do { F = R.int(4, 80); A = R.int(4, 60) * 10; t = F * 1000 / A; } while (t < 15 || t > 150);
      return number('A pin carries a shear load of ' + F + ' kN across a shear area of ' + A + ' mm². Find the shear stress, in MPa.' + dpNote(1), t, { dp: 1, unit: 'MPa', v: 'area', g: { F: F, A: A } },
        ['N ' + DIV + ' mm² gives MPa: ' + TAU + ' = F ' + DIV + ' A = ' + (F * 1000) + ' ' + DIV + ' ' + A + ' = ' + num(t, 1) + ' MPa.']);
    }
    do { n = R.int(2, 8); d = R.pick([6, 8, 10, 12, 16, 20, 22, 24]); F = R.int(4, 120); A = Math.PI * d * d / 4; t = F * 1000 / (n * A); } while (t < (L === 3 ? 40 : 15) || t > 120);
    var said = 'A lap joint is held by ' + n + ' rivets, each ' + d + ' mm across, in single shear. It carries a load of ' + F + ' kN.';
    var lines = ['One rivet: halve the diameter, r = ' + num(d / 2) + ' mm, so A = ' + PI + 'r² = ' + PI + ' ' + TIMES + ' ' + num(d / 2) + '² = ' + num(A, 2) + ' mm². All ' + n + ': ' + num(n * A, 2) + ' mm².',
      'N ' + DIV + ' mm² gives MPa: ' + TAU + ' = ' + (F * 1000) + ' ' + DIV + ' ' + num(n * A, 2) + ' = ' + num(t, 2) + ' MPa.'];
    var g = { n: n, d: d, F: F };
    if (L === 2) return number(said + ' Find the shear stress in the rivets, in MPa.' + dpNote(1), t, { dp: 1, unit: 'MPa', v: 'tau', g: g }, lines.slice(0, 1).concat(['N ' + DIV + ' mm² gives MPa: ' + TAU + ' = ' + (F * 1000) + ' ' + DIV + ' ' + num(n * A, 2) + ' = ' + num(t, 1) + ' MPa.']));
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
      [lines[0], 'Working stress = ' + ult + ' ' + DIV + ' ' + k + ' = ' + trim(allow, 4) + ' MPa.', 'MPa ' + TIMES + ' mm² gives N: F = ' + TAU + ' ' + TIMES + ' A = ' + trim(allow, 4) + ' ' + TIMES + ' ' + num(n * A, 2) + ' = ' + num(Fmax * 1000, 0) + ' N = ' + num(Fmax, 1) + ' kN.']);
  });
  // Lesson 6: motion, energy and power.
  skill('me-mech', 'me-motion', 'Equations of motion', { calc: true, hint: formula('a = (v ' + MINUS + ' u) ' + DIV + ' t.  distance = (u + v) ' + DIV + ' 2 ' + TIMES + ' t, the average speed times the time.  m/s = km/h ' + DIV + ' 3.6') }, function (L, R) {
    var u, v, t, s, a;
    if (L === 1) {
      v = R.int(10, 130);
      return number('A vehicle travels at ' + v + ' km/h. What is that in m/s?' + dpNote(2), v / 3.6, { dp: 2, unit: 'm/s', v: 'kmh', g: { v: v } },
        ['1 km/h is 1000 m in 3600 s, so divide by 3.6: ' + v + ' ' + DIV + ' 3.6 = ' + num(v / 3.6, 2) + ' m/s.']);
    }
    var ms = function (k) { return k + ' km/h = ' + trim(k / 3.6, 4) + ' m/s'; }, sp = function (k) { return k ? trim(k / 3.6, 4) : '0'; };
    if (L === 2) {
      u = R.int(0, 6) * 10; v = u + R.int(2, 9) * 10; t = R.int(4, 30); a = (v - u) / 3.6 / t;
      return number('A vehicle speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. Find its acceleration.' + dpNote(2), a, { dp: 2, unit: 'm/s²', v: 'a', g: { u: u, v: v, t: t } },
        [(u ? ms(u) + ' and ' : '') + ms(v) + '.', 'a = (v ' + MINUS + ' u) ' + DIV + ' t = ' + (u ? '(' + trim(v / 3.6, 4) + ' ' + MINUS + ' ' + trim(u / 3.6, 4) + ')' : trim(v / 3.6, 4)) + ' ' + DIV + ' ' + t + ' = ' + num(a, 2) + ' m/s².']);
    }
    if (R.bool()) {
      u = R.int(0, 6) * 10; v = u + R.int(2, 9) * 10; t = R.int(5, 60); s = (u + v) / 3.6 / 2 * t;
      return number('A train speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. How far does it travel in that time?' + dpNote(1), s, { dp: 1, unit: 'm', v: 's', g: { u: u, v: v, t: t } },
        [(u ? ms(u) + ' and ' : '') + ms(v) + '.', 'Average speed times the time: s = (u + v) ' + DIV + ' 2 ' + TIMES + ' t = (' + sp(u) + ' + ' + trim(v / 3.6, 4) + ') ' + DIV + ' 2 ' + TIMES + ' ' + t + ' = ' + num(s, 1) + ' m.']);
    }
    do { u = R.int(0, 6) * 10; v = u + R.int(2, 9) * 10; s = R.int(3, 60) * 10; a = (Math.pow(v / 3.6, 2) - Math.pow(u / 3.6, 2)) / (2 * s); } while (a < 0.2 || a > 4);
    return number('A vehicle speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h over ' + s + ' m. Find its acceleration.' + dpNote(2), a, { dp: 2, unit: 'm/s²', v: 'vsq', g: { u: u, v: v, s: s } },
      [(u ? ms(u) + ' and ' : '') + ms(v) + '.', 'The average speed sits halfway: (' + sp(u) + ' + ' + trim(v / 3.6, 4) + ') ' + DIV + ' 2 = ' + trim((u + v) / 7.2, 4) + ' m/s.',
        'Time = distance ' + DIV + ' average speed = ' + s + ' ' + DIV + ' ' + trim((u + v) / 7.2, 4) + ' = ' + sig(7.2 * s / (u + v), 6) + ' s.',
        'a = (v ' + MINUS + ' u) ' + DIV + ' t = ' + (u ? '(' + trim(v / 3.6, 4) + ' ' + MINUS + ' ' + trim(u / 3.6, 4) + ')' : trim(v / 3.6, 4)) + ' ' + DIV + ' ' + sig(7.2 * s / (u + v), 6) + ' = ' + num(a, 2) + ' m/s².']);
  });
  skill('me-mech', 'me-fma', 'Force and the inertia force', { calc: true, hint: formula('F = ma.  The inertia force, ma, acts against the acceleration.  Over a distance: F = change in kinetic energy ' + DIV + ' distance, and kJ ' + DIV + ' m gives kN') }, function (L, R) {
    var m, a, u, v, t, s, F;
    var sp0 = function (k) { return k ? trim(k / 3.6, 4) : '0'; };
    if (L === 1) {
      m = R.int(8, 50) * 50; a = R.int(2, 30) / 10; F = m * a / 1000;
      return number(an(m) + ' kg vehicle accelerates at ' + num(a) + ' m/s². Find the force needed, in newtons.', m * a, { unit: 'N', v: 'ma', g: { m: m, a: a } },
        ['F = ma = ' + m + ' ' + TIMES + ' ' + num(a) + ' = ' + num(m * a) + ' N.']);
    }
    if (L === 2) {
      m = R.int(8, 30) / 10 * 1000; u = R.int(0, 5) * 10; v = u + R.int(2, 7) * 10; t = R.int(5, 20); a = (v - u) / 3.6 / t; F = m * a / 1000;
      return number(an(num(m / 1000)) + ' t car speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. Find its inertia force, in kN.' + dpNote(2), F, { dp: 2, unit: 'kN', v: 'speeds', g: { m: m, u: u, v: v, t: t } },
        ['a = ' + (u ? '(' + trim(v / 3.6, 4) + ' ' + MINUS + ' ' + trim(u / 3.6, 4) + ')' : trim(v / 3.6, 4)) + ' ' + DIV + ' ' + t + ' = ' + num(a, 5) + ' m/s², with the speeds in m/s.', 'F = ma = ' + m + ' ' + TIMES + ' ' + num(a, 5) + ' = ' + num(m * a, 0) + ' N = ' + num(F, 2) + ' kN.']);
    }
    var stop = R.bool();
    do {
      m = R.pick([R.int(10, 25) / 10, R.int(8, 40)]) * 1000;
      if (stop) { u = R.int(3, 11) * 10; v = 0; } else { u = R.int(0, 5) * 10; v = u + R.int(2, 6) * 10; }
      s = R.int(2, 30) * 10; a = Math.abs(Math.pow(v / 3.6, 2) - Math.pow(u / 3.6, 2)) / (2 * s); F = m * a / 1000;
    } while (a < 0.3 || a > 6);
    // The distance is given and the time is not, so count energy: kJ ÷ m gives kN.
    var dv2 = Math.abs(Math.pow(v / 3.6, 2) - Math.pow(u / 3.6, 2)), ke = m * dv2 / 2000;
    return number(an(num(m / 1000)) + ' t vehicle ' + (stop ? 'brakes steadily from ' + u + ' km/h to a stop in ' + s + ' m. Find the braking force' : 'speeds up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h over ' + s + ' m. Find the force that accelerates it') + ', in kN.' + dpNote(2),
      F, { dp: 2, unit: 'kN', v: stop ? 'brake' : 'push', g: { m: m, u: u, v: v, s: s } },
      [(u ? u + ' km/h = ' + trim(u / 3.6, 4) + ' m/s' : 'u = 0') + (v ? ' and ' + v + ' km/h = ' + trim(v / 3.6, 4) + ' m/s' : ' and v = 0') + '.',
        'Square each speed and take away: ' + (stop ? trim(u / 3.6, 4) + '² ' + MINUS + ' 0' : trim(v / 3.6, 4) + '² ' + MINUS + ' ' + sp0(u) + '²') + ' = ' + sig(dv2, 7) + '.',
        'The kinetic energy it ' + (stop ? 'loses' : 'gains') + ': ½ ' + TIMES + ' ' + m + ' ' + TIMES + ' ' + sig(dv2, 7) + ' = ' + sig(ke * 1000, 8) + ' J = ' + sig(ke, 7) + ' kJ.',
        'Cover F in the work triangle. kJ ' + DIV + ' m gives kN: F = W ' + DIV + ' d = ' + sig(ke, 7) + ' ' + DIV + ' ' + s + ' = ' + num(F, 2) + ' kN.']);
  });
  skill('me-mech', 'me-momentum', 'Momentum when two masses join', { calc: true, keys: [MINUS], hint: rule('Momentum before equals momentum after: m_1 u_1 + m_2 u_2 = (m_1 + m_2)v. Give each velocity a sign for its direction.') }, function (L, R) {
    var m1, m2, u1, u2, v;
    if (L === 1) {
      m1 = R.int(2, 80) * 25; u1 = R.int(5, 150) / 10;
      return number(an(m1) + ' kg trolley moves at ' + num(u1) + ' m/s. Find its momentum.', m1 * u1, { unit: 'kg m/s', v: 'p', g: { m1: m1, u1: u1 } },
        ['Momentum = mv = ' + m1 + ' ' + TIMES + ' ' + num(u1) + ' = ' + num(m1 * u1) + ' kg m/s.']);
    }
    if (L === 2) {
      m1 = R.int(5, 40); m2 = R.int(5, 40); u1 = R.int(5, 40) / 10; v = m1 * u1 / (m1 + m2);
      return number(an(m1) + ' t wagon rolling at ' + num(u1) + ' m/s runs into a stationary ' + m2 + ' t wagon, and they couple together. Find their speed just after.' + dpNote(2), v, { dp: 2, unit: 'm/s', v: 'join', g: { m1: m1, u1: u1, m2: m2, u2: 0 } },
        ['Momentum before: ' + m1 + ' ' + TIMES + ' ' + num(u1) + ' = ' + num(m1 * u1) + ' t m/s. The second wagon has none.', 'v = ' + num(m1 * u1) + ' ' + DIV + ' (' + m1 + ' + ' + m2 + ') = ' + num(v, 2) + ' m/s.']);
    }
    var head = R.bool();
    for (;;) {
      m1 = R.int(4, 60) * 5; m2 = R.int(4, 60) * 5; u1 = R.int(5, 60) / 10; u2 = R.int(5, 60) / 10 * (head ? -1 : 1);
      v = (m1 * u1 + m2 * u2) / (m1 + m2);
      if ((head || u2 < u1) && Math.abs(v) >= 0.02) break;
    }
    var said = head ? an(m1) + ' kg vehicle moving at ' + num(u1) + ' m/s meets ' + an(m2, true) + ' kg vehicle coming the other way at ' + num(-u2) + ' m/s. They lock together.'
      : an(m1) + ' kg vehicle moving at ' + num(u1) + ' m/s runs into the back of ' + an(m2, true) + ' kg vehicle going the same way at ' + num(u2) + ' m/s. They lock together.';
    var way = v > 0 ? 'the first vehicle\'s way' : 'the second vehicle\'s way';
    return number(said + ' Take the first vehicle\'s direction as positive. Find their velocity just after, with its sign.' + dpNote(3), v, { dp: 3, unit: 'm/s', v: head ? 'head' : 'chase', g: { m1: m1, u1: u1, m2: m2, u2: u2 } },
      [(head ? 'The second vehicle moves the other way, so u_2 = ' + num(u2) + ' m/s. ' : '') + 'Momentum before: ' + m1 + ' ' + TIMES + ' ' + num(u1) + ' + ' + m2 + ' ' + TIMES + ' ' + br(u2) + ' = ' + num(m1 * u1) + ' + ' + br(m2 * u2) + ' = ' + num(m1 * u1 + m2 * u2) + ' kg m/s.',
        'v = ' + num(m1 * u1 + m2 * u2) + ' ' + DIV + ' (' + m1 + ' + ' + m2 + ') = ' + num(v, 3) + ' m/s' + (head ? ', ' + way : '') + '.']);
  });
  skill('me-mech', 'me-tractive', 'Tractive effort up a slope', { calc: true, hint: formula('tractive effort = ma + mg sin ' + THETA + ' + friction, where sin ' + THETA + ' = 1 ' + DIV + ' n on a slope of 1 in n') }, function (L, R) {
    var m = R.int(16, 50) * 50, n = R.int(8, 40), down = m * 9.81 / n, fr, u, v, t, a, TE;
    var slope = 'a slope of 1 in ' + n + ', measured along the slope', G = ' Take g = 9.81 m/s².';
    var downLine = 'sin ' + THETA + ' = 1 ' + DIV + ' ' + n + ', so the weight\'s part down the slope is mg ' + DIV + ' ' + n + ' = ' + m + ' ' + TIMES + ' 9.81 ' + DIV + ' ' + n + ' = ' + num(down, 1) + ' N.';
    if (L === 1) return number(an(m) + ' kg car stands on ' + slope + '. Find the part of its weight acting down the slope.' + G + dpNote(1), down, { dp: 1, unit: 'N', v: 'down', g: { m: m, n: n } }, [downLine]);
    fr = R.int(4, 40) * 25;
    if (L === 2) {
      TE = down + fr;
      return number(an(m) + ' kg car climbs ' + slope + ', at a steady speed against ' + fr + ' N of friction. Find the tractive effort, in newtons.' + G + dpNote(1), TE, { dp: 1, unit: 'N', v: 'steady', g: { m: m, n: n, fr: fr } },
        [downLine, 'At a steady speed there is no inertia force: ' + num(down, 1) + ' + ' + fr + ' = ' + num(TE, 1) + ' N.']);
    }
    u = R.int(0, 5) * 10; v = u + R.int(2, 6) * 10; t = R.int(8, 30); a = (v - u) / 3.6 / t; TE = (m * a + down + fr) / 1000;
    return number(an(m) + ' kg car climbs ' + slope + ', speeding up steadily from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h in ' + t + ' s. Friction is ' + fr + ' N. Find the tractive effort, in kN.' + G + dpNote(2), TE, { dp: 2, unit: 'kN', v: 'accel', g: { m: m, n: n, fr: fr, u: u, v: v, t: t } },
      ['a = ' + (u ? '(' + trim(v / 3.6, 4) + ' ' + MINUS + ' ' + trim(u / 3.6, 4) + ')' : trim(v / 3.6, 4)) + ' ' + DIV + ' ' + t + ' = ' + num(a, 5) + ' m/s², with the speeds in m/s.', 'Inertia force: ma = ' + m + ' ' + TIMES + ' ' + num(a, 5) + ' = ' + num(m * a, 1) + ' N.', downLine,
        'Tractive effort = ' + num(m * a, 1) + ' + ' + num(down, 1) + ' + ' + fr + ' = ' + num(round(m * a, 1) + round(down, 1) + fr, 1) + ' N = ' + num(TE, 2) + ' kN.']);
  });
  skill('me-mech', 'me-work', 'Work and average power', { calc: true, hint: formula('work = force ' + TIMES + ' distance.  average power = force ' + TIMES + ' average speed, the same sum as work ' + DIV + ' time') }, function (L, R) {
    var F = R.int(5, 80) / 10, d, t, W, P;
    if (L === 1) {
      d = R.int(2, 60) * 10; W = F * d;
      return number('A winch hauls a load ' + d + ' m with a steady pull of ' + num(F) + ' kN. Find the work done, in kJ.', W, { unit: 'kJ', v: 'W', g: { F: F, d: d } },
        ['kN ' + TIMES + ' m gives kJ: work = F ' + TIMES + ' d = ' + num(F) + ' kN ' + TIMES + ' ' + d + ' m = ' + num(W) + ' kJ.']);
    }
    if (L === 2) {
      d = R.int(2, 60) * 10; t = R.int(10, 120); W = F * d; P = W / t;
      return number('A winch hauls a load ' + d + ' m in ' + t + ' s with a steady pull of ' + num(F) + ' kN. Find its average power, in kW.' + dpNote(2), P, { dp: 2, unit: 'kW', v: 'P', g: { F: F, d: d, t: t } },
        ['Work = ' + num(F) + ' ' + TIMES + ' ' + d + ' = ' + num(W) + ' kJ.', 'P = ' + num(W) + ' ' + DIV + ' ' + t + ' = ' + num(P, 2) + ' kW.']);
    }
    var u = R.int(0, 4) * 10, v = u + R.int(2, 6) * 10;
    F = R.int(15, 60) / 10; d = R.int(5, 60) * 10; t = 2 * d / ((u + v) / 3.6); W = F * d; P = W / t;
    return number('A car\'s tractive effort is a steady ' + num(F) + ' kN while it speeds up evenly from ' + (u ? u + ' km/h' : 'rest') + ' to ' + v + ' km/h over ' + d + ' m. Find the average power, in kW.' + dpNote(1), P, { dp: 1, unit: 'kW', v: 'car', g: { F: F, d: d, u: u, v: v } },
      ['In m/s: ' + (u ? trim(u / 3.6, 4) + ' and ' : '0 and ') + trim(v / 3.6, 4) + '.', 'The average speed sits halfway: (' + (u ? trim(u / 3.6, 4) : '0') + ' + ' + trim(v / 3.6, 4) + ') ' + DIV + ' 2 = ' + trim((u + v) / 7.2, 4) + ' m/s.',
        'Power is force ' + TIMES + ' average speed, and kN ' + TIMES + ' m/s gives kW: P = F ' + TIMES + ' v = ' + num(F) + ' ' + TIMES + ' ' + trim((u + v) / 7.2, 4) + ' = ' + num(P, 1) + ' kW.']);
  });
  skill('me-mech', 'me-forge', 'Energy in a drop forge', { calc: true, hint: formula('potential energy = mgh.  mgh = F ' + TIMES + ' d, for an average force F over a distance d.  J ' + DIV + ' mm gives kN') }, function (L, R) {
    var m = R.int(10, 200) * 10, h = R.int(5, 30) / 10, PE = m * 9.81 * h, G = ' Take g = 9.81 m/s².';
    if (L === 1) return number(an(m) + ' kg drop hammer is raised ' + num(h) + ' m. Find the potential energy it gains, in kJ.' + G + dpNote(2), PE / 1000, { dp: 2, unit: 'kJ', v: 'PE', g: { m: m, h: h } },
      ['PE = mgh = ' + m + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + trim(PE, 3) + ' J = ' + num(PE / 1000, 2) + ' kJ.']);
    if (L === 2) {
      var v = Math.sqrt(2 * 9.81 * h);
      return number(an(m) + ' kg drop hammer falls freely through ' + num(h) + ' m. How fast is it moving when it strikes?' + G + dpNote(2), v, { dp: 2, unit: 'm/s', v: 'v', g: { m: m, h: h } },
        ['The potential energy becomes kinetic: mgh = ½mv². The mass cancels, so v² = 2gh.', 'v² = 2 ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + num(2 * 9.81 * h, 3) + ', so v = ' + num(v, 2) + ' m/s.']);
    }
    var d = R.int(5, 40), F = PE / (d / 1000) / 1000;
    return number(an(m) + ' kg drop hammer falls ' + num(h) + ' m in all before it stops, the last ' + d + ' mm of that into the metal it stamps. Find the average stamping force, in kN.' + G + dpNote(1), F, { dp: 1, unit: 'kN', v: 'F', g: { m: m, h: h, d: d } },
      ['Energy given up: mgh = ' + m + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h) + ' = ' + trim(PE, 3) + ' J.', 'It is all spent pushing the metal ' + d + ' mm: F ' + TIMES + ' d = mgh.',
        'Cover F, keeping the dent in mm. J ' + DIV + ' mm gives kN: F = ' + trim(PE, 3) + ' ' + DIV + ' ' + d + ' = ' + num(F, 1) + ' kN.']);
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
        ['Pressure at half the depth: ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h / 2) + ' = ' + trim(liq[1] * 9.81 * h / 2, 4) + ' Pa.', 'Wetted area: ' + num(h) + ' ' + TIMES + ' ' + num(b) + ' = ' + num(h * b) + ' m².',
          'Thrust = ' + trim(liq[1] * 9.81 * h / 2, 4) + ' ' + TIMES + ' ' + num(h * b) + ' = ' + num(F * 1000, 0) + ' N = ' + num(F, 1) + ' kN.']);
    }
    var l1, l2, h1, h2, F1, F2;
    do {
      l1 = R.pick(LIQ); l2 = R.pick(LIQ); h1 = R.int(6, 24) / 4; h2 = R.int(2, 20) / 4; b = R.int(2, 12) / 2;
      F1 = l1[1] * 9.81 * h1 * h1 * b / 2 / 1000; F2 = l2[1] * 9.81 * h2 * h2 * b / 2 / 1000;
    } while (h2 >= h1 || F1 < 1.5 * F2);
    var net = F1 - F2, M = F1 * h1 / 3 - F2 * h2 / 3, y = M / net;
    var netS = round(F1, 3) - round(F2, 3), MS = round(F1, 3) * h1 / 3 - round(F2, 3) * h2 / 3;   // as the shown figures give them
    var said = 'A vertical plate ' + num(b) + ' m wide divides a tank. On one side ' + l1[0] + ' (density ' + l1[1] + ' kg/m³) stands ' + num(h1) + ' m deep; on the other, ' + l2[0] + ' (density ' + l2[1] + ' kg/m³) stands ' + num(h2) + ' m deep.';
    var g = { r1: l1[1], h1: h1, r2: l2[1], h2: h2, b: b };
    var lines = ['Thrust from the deeper side: ' + l1[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h1 / 2) + ' ' + TIMES + ' ' + num(h1 * b) + ' = ' + num(F1 * 1000, 0) + ' N = ' + num(F1, 3) + ' kN, acting ' + num(h1) + ' ' + DIV + ' 3 = ' + trim(h1 / 3, 3) + ' m above the base.',
      'Thrust from the other side: ' + l2[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(h2 / 2) + ' ' + TIMES + ' ' + num(h2 * b) + ' = ' + num(F2 * 1000, 0) + ' N = ' + num(F2, 3) + ' kN, acting ' + num(h2) + ' ' + DIV + ' 3 = ' + trim(h2 / 3, 3) + ' m above the base.'];
    var k = R.int(0, 2);
    if (k === 0) return number(said + ' Find the net thrust on the plate, in kN.' + G + dpNote(1), net, { dp: 1, unit: 'kN', v: 'net', g: g }, lines.concat(['Net thrust = ' + num(F1, 3) + ' ' + MINUS + ' ' + num(F2, 3) + ' = ' + num(net, 1) + ' kN.']));
    var mLine = 'Moments about the base: ' + num(F1, 3) + ' ' + TIMES + ' ' + num(h1) + ' ' + DIV + ' 3 ' + MINUS + ' ' + num(F2, 3) + ' ' + TIMES + ' ' + num(h2) + ' ' + DIV + ' 3 = ' + num(k === 1 ? M : MS, k === 1 ? 1 : 3) + ' kN m.';
    if (k === 1) return number(said + ' Find the overturning moment about the base of the plate, in kN m.' + G + dpNote(1), M, { dp: 1, unit: 'kN m', v: 'M', g: g }, lines.concat([mLine]));
    return number(said + ' How far above the base does the net thrust act?' + G + dpNote(2), y, { dp: 2, unit: 'm', v: 'y', g: g },
      lines.concat(['Net thrust = ' + num(F1, 3) + ' ' + MINUS + ' ' + num(F2, 3) + ' = ' + num(netS, 3) + ' kN.', mLine, 'Height = moment ' + DIV + ' net thrust = ' + num(MS, 3) + ' ' + DIV + ' ' + num(netS, 3) + ' = ' + num(y, 2) + ' m.']));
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
      return number(an(m) + ' kg ' + body[0] + ' mooring block of volume ' + num(V) + ' m³ hangs from a cable, fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the tension in the cable, in kN.' + G + dpNote(2), T, { dp: 2, unit: 'kN', v: 'T', g: { rho: liq[1], V: V, m: m } },
        ['Weight: ' + m + ' ' + TIMES + ' 9.81 = ' + num(m * 9.81, 4) + ' N. Up-thrust: ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(V) + ' = ' + num(liq[1] * 9.81 * V, 4) + ' N.',
          'The cable takes the rest: ' + num(m * 9.81, 4) + ' ' + MINUS + ' ' + num(liq[1] * 9.81 * V, 4) + ' = ' + num(T * 1000, 4) + ' N = ' + num(T, 2) + ' kN.']);
    }
    var l = R.int(4, 20) / 2, b = R.int(4, 16) / 2, hh = R.int(3, 10) / 2;
    V = l * b * hh;
    var dims = num(l) + ' m long, ' + num(b) + ' m wide and ' + num(hh) + ' m high', disp = liq[1] * V / 1000;
    if (R.bool()) {
      var M = Math.round(disp * R.int(55, 92) / 100 * 2) / 2, ball = disp - M;
      return number('A sealed subsea module is a box ' + dims + ', with a mass of ' + num(M) + ' t. How many tonnes of ballast must it take on to hang neutrally buoyant, fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³)?' + dpNote(2), ball, { dp: 2, unit: 't', v: 'ballast', g: { rho: liq[1], V: V, M: M } },
        ['Volume: ' + num(l) + ' ' + TIMES + ' ' + num(b) + ' ' + TIMES + ' ' + num(hh) + ' = ' + num(V) + ' m³.', 'The water it pushes aside has a mass of ' + liq[1] + ' ' + TIMES + ' ' + num(V) + ' = ' + num(liq[1] * V) + ' kg = ' + trim(disp, 3) + ' t.',
          'Neutral when its mass matches that: ' + trim(disp, 3) + ' ' + MINUS + ' ' + num(M) + ' = ' + num(ball, 2) + ' t of ballast.']);
    }
    var Tk = Math.round(liq[1] * 9.81 * V / 1000 * R.int(30, 200) / 100), Uk = liq[1] * 9.81 * V / 1000, mass = (Tk + Uk) / 9.81;
    return number('A crane holds a submerged structure on a cable with a tension of ' + Tk + ' kN. The structure displaces the same water as a box ' + dims + ', fully under ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the structure\'s mass, in tonnes.' + G + dpNote(1),
      mass, { dp: 1, unit: 't', v: 'mass', g: { rho: liq[1], V: V, T: Tk } },
      ['Volume: ' + num(l) + ' ' + TIMES + ' ' + num(b) + ' ' + TIMES + ' ' + num(hh) + ' = ' + num(V) + ' m³. Up-thrust: ' + liq[1] + ' ' + TIMES + ' 9.81 ' + TIMES + ' ' + num(V) + ' = ' + trim(Uk * 1000, 2) + ' N.',
        'Its weight is held by the cable and the up-thrust together: ' + (Tk * 1000) + ' + ' + trim(Uk * 1000, 2) + ' = ' + trim((Tk + Uk) * 1000, 2) + ' N.', 'm = W ' + DIV + ' g = ' + trim((Tk + Uk) * 1000, 2) + ' ' + DIV + ' 9.81 = ' + num(mass * 1000, 0) + ' kg = ' + num(mass, 1) + ' t.']);
  });
  skill('me-mech', 'me-flow', 'Flow in a tapered pipe', { calc: true, hint: formula('Q = Av, the same at every section.  A = ' + PI + 'r², with r half the bore.  v_2 = v_1 ' + TIMES + ' (d_1 ' + DIV + ' d_2)².  mass flow = ' + String.fromCharCode(961) + 'Q') }, function (L, R) {
    var RHO = String.fromCharCode(961), DS = [25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300], d1, d2, v1, v2, A1, Q;
    var area = function (d) { return Math.PI * Math.pow(d / 1000, 2) / 4; };
    var aLine = function (d, A, i) { return 'Halve the bore: r = ' + num(d / 2000) + ' m. A' + (i ? '_' + i : '') + ' = ' + PI + 'r² = ' + PI + ' ' + TIMES + ' ' + num(d / 2000) + '² = ' + sig(A, 6) + ' m².'; };
    if (L === 1) {
      d1 = R.pick(DS); v1 = R.int(5, 40) / 10; A1 = area(d1); Q = A1 * v1;
      return number('Water flows at ' + num(v1) + ' m/s along a pipe of ' + d1 + ' mm bore. Find the flow, in litres a second.' + dpNote(2), Q * 1000, { dp: 2, unit: 'L/s', v: 'Q', g: { d1: d1, v1: v1 } },
        [aLine(d1, A1), 'Q = Av = ' + sig(A1, 6) + ' ' + TIMES + ' ' + num(v1) + ' = ' + sig(Q, 6) + ' m³/s = ' + num(Q * 1000, 2) + ' L/s.']);
    }
    if (L === 2) {
      do { d1 = R.pick(DS); d2 = R.pick(DS); v1 = R.int(5, 40) / 10; v2 = v1 * Math.pow(d1 / d2, 2); } while (d1 === d2 || v2 > 15 || v2 < 0.1);
      return number('A pipe changes from ' + d1 + ' mm bore to ' + d2 + ' mm bore. Liquid moves at ' + num(v1) + ' m/s in the ' + d1 + ' mm part. Find its speed in the ' + d2 + ' mm part.' + dpNote(2), v2, { dp: 2, unit: 'm/s', v: 'v2', g: { d1: d1, d2: d2, v1: v1 } },
        ['The same flow passes each part, and the area goes with the bore squared. So scale the speed by the bore ratio squared: v_2 = v_1 ' + TIMES + ' (d_1 ' + DIV + ' d_2)².', 'v_2 = ' + num(v1) + ' ' + TIMES + ' (' + d1 + ' ' + DIV + ' ' + d2 + ')² = ' + num(v1) + ' ' + TIMES + ' ' + num(Math.pow(d1 / d2, 2), 4) + ' = ' + num(v2, 2) + ' m/s.']);
    }
    var liq = R.pick([['water', 1000], ['seawater', 1025], ['fuel oil', 890], ['lubricating oil', 870]]);
    do { d1 = R.pick(DS.slice(4)); d2 = R.pick(DS.slice(0, 8)); } while (d2 >= d1);
    if (R.bool()) {
      v1 = R.int(5, 30) / 10; A1 = area(d1); Q = A1 * v1;
      return number('A pipe tapers from ' + d1 + ' mm bore to ' + d2 + ' mm bore. ' + liq[0].charAt(0).toUpperCase() + liq[0].slice(1) + ' (density ' + liq[1] + ' kg/m³) enters the wide end at ' + num(v1) + ' m/s. Find the mass flow, in kg/s.' + dpNote(2), liq[1] * Q, { dp: 2, unit: 'kg/s', v: 'mass', g: { rho: liq[1], d1: d1, v1: v1 } },
        [aLine(d1, A1, 1), 'Q = A_1 v_1 = ' + sig(A1, 6) + ' ' + TIMES + ' ' + num(v1) + ' = ' + sig(Q, 6) + ' m³/s. The same flow passes the narrow end.', 'Mass flow = ' + RHO + 'Q = ' + liq[1] + ' ' + TIMES + ' ' + sig(Q, 6) + ' = ' + num(liq[1] * Q, 2) + ' kg/s.']);
    }
    var mf, A2;
    do { mf = R.int(5, 400) / 10; A2 = area(d2); Q = mf / liq[1]; v2 = Q / A2; } while (v2 > 15 || v2 < 0.3);
    return number('A pipe tapers from ' + d1 + ' mm bore to ' + d2 + ' mm bore and carries ' + num(mf) + ' kg/s of ' + liq[0] + ' (density ' + liq[1] + ' kg/m³). Find the speed at the narrow end.' + dpNote(2), v2, { dp: 2, unit: 'm/s', v: 'v-narrow', g: { rho: liq[1], d2: d2, mf: mf } },
      ['Q = mass flow ' + DIV + ' ' + RHO + ' = ' + num(mf) + ' ' + DIV + ' ' + liq[1] + ' = ' + sig(Q, 6) + ' m³/s.', aLine(d2, A2, 2), 'v_2 = Q ' + DIV + ' A_2 = ' + sig(Q, 6) + ' ' + DIV + ' ' + sig(A2, 6) + ' = ' + num(v2, 2) + ' m/s.']);
  });
  // Lesson 8: heat and gases.
  skill('me-mech', 'me-expand', 'Linear expansion', { calc: true, hint: formula('change in length = ' + String.fromCharCode(945) + ' ' + TIMES + ' length ' + TIMES + ' change in temperature') }, function (L, R) {
    var AL = String.fromCharCode(945), MAT = [['steel', 12], ['copper', 17], ['brass', 19], ['aluminium', 23]], m = R.pick(MAT), a = m[1] * 1e-6;
    var al = ' Take ' + AL + ' = ' + m[1] + ' ' + TIMES + ' 10^{' + MINUS + '6} per ' + DEG + 'C.', len, dT, dl;
    if (L === 1) {
      len = R.int(1, 40) / 2; dT = R.int(2, 16) * 5; dl = a * len * 1000 * dT;
      return number(an(m[0]) + ' pipe ' + num(len) + ' m long warms by ' + dT + ' ' + DEG + 'C. How much longer does it get, in mm?' + al + dpNote(3), dl, { dp: 3, unit: 'mm', v: 'dl', g: { a: m[1], len: len * 1000, dT: dT } },
        ['Change in length = ' + AL + 'L' + String.fromCharCode(916) + 'T = ' + num(a, 7) + ' ' + TIMES + ' ' + num(len * 1000) + ' ' + TIMES + ' ' + dT + ' = ' + num(dl, 3) + ' mm.']);
    }
    if (L === 2) {
      len = R.int(4, 60) * 50; var T1 = R.int(10, 25), up = R.bool(), T2 = up ? T1 + R.int(4, 30) * 5 : T1 - R.int(2, 8) * 5;
      dT = T2 - T1; dl = a * len * dT;
      return number(an(m[0]) + ' bar is ' + len + ' mm long at ' + T1 + ' ' + DEG + 'C. Find its length at ' + num(T2) + ' ' + DEG + 'C, in mm.' + al + dpNote(2), len + dl, { dp: 2, unit: 'mm', v: 'new', g: { a: m[1], len: len, dT: dT } },
        [String.fromCharCode(916) + 'T = ' + num(T2) + ' ' + MINUS + ' ' + T1 + ' = ' + num(dT) + ' ' + DEG + 'C.', 'Change = ' + num(a, 7) + ' ' + TIMES + ' ' + len + ' ' + TIMES + ' ' + br(dT) + ' = ' + num(dl, 4) + ' mm.',
          'New length = ' + len + ' + ' + br(dl, 4) + ' = ' + num(len + dl, 2) + ' mm.']);
    }
    var d, gap, T0, rise;
    do { d = R.int(4, 40) * 5; gap = R.int(5, 40) / 100; T0 = R.int(15, 22); rise = gap / (a * d); } while (rise < 30 || rise > 350);
    return number(an(m[0]) + ' ring has a bore of ' + d + ' mm at ' + T0 + ' ' + DEG + 'C. To slide it over a shaft, the bore must grow by ' + num(gap) + ' mm. To what temperature must it be heated?' + al + dpNote(1), T0 + rise, { dp: 1, unit: DEG + 'C', v: 'fit', g: { a: m[1], d: d, gap: gap, T0: T0 } },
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
        ['Melt it at 0 ' + DEG + 'C: mL = ' + num(m) + ' ' + TIMES + ' 335 = ' + trim(melt, 1) + ' kJ.', 'Warm the water: mc' + DT + 'T = ' + num(m) + ' ' + TIMES + ' 4.19 ' + TIMES + ' ' + T + ' = ' + num(warm, 2) + ' kJ.', 'Total: ' + num(Q, 1) + ' kJ.']);
    }
    var t0 = R.int(2, 25), ice = m * 2.1 * t0;
    Q = (ice + melt + warm) / 1000;
    return number('Find the heat needed to turn ' + num(m) + ' kg of ice at ' + MINUS + t0 + ' ' + DEG + 'C into water at ' + T + ' ' + DEG + 'C, in MJ.' + consts + dpNote(3), Q, { dp: 3, unit: 'MJ', v: 'full', g: { m: m, T: T, T0: -t0 } },
      ['Warm the ice to 0 ' + DEG + 'C: ' + num(m) + ' ' + TIMES + ' 2.1 ' + TIMES + ' ' + t0 + ' = ' + num(ice, 2) + ' kJ.', 'Melt it: ' + num(m) + ' ' + TIMES + ' 335 = ' + trim(melt, 1) + ' kJ.',
        'Warm the water: ' + num(m) + ' ' + TIMES + ' 4.19 ' + TIMES + ' ' + T + ' = ' + num(warm, 2) + ' kJ.', 'Total: ' + num(ice + melt + warm, 2) + ' kJ = ' + num(Q, 3) + ' MJ.']);
  });
  skill('me-mech', 'me-gaslaws', 'Boyle\'s and Charles\' laws', { calc: true, hint: formula('p_1 V_1 ' + DIV + ' T_1 = p_2 V_2 ' + DIV + ' T_2, with T in kelvin: add 273 to ' + DEG + 'C.  Scale the old value: new = old ' + TIMES + ' each ratio, bigger on top to grow, smaller on top to shrink') }, function (L, R) {
    var p1, p2, V1, V2, T1, T2, K1, K2;
    if (L === 1) {
      p1 = R.int(10, 40) / 10; V1 = R.int(4, 60) * 5;
      if (R.bool()) {
        p2 = p1 + R.int(5, 60) / 10; V2 = p1 * V1 / p2;
        return number('Air in a cylinder is squeezed slowly, at a steady temperature, from ' + num(p1) + ' bar absolute and ' + V1 + ' L to ' + num(p2) + ' bar absolute. Find its new volume, in litres.' + dpNote(1), V2, { dp: 1, unit: 'L', v: 'V2', g: { p1: p1, V1: V1, p2: p2 } },
          ['More pressure means less room, so the volume shrinks. Scale it by the pressures, smaller on top: V_2 = ' + V1 + ' ' + TIMES + ' ' + num(p1) + ' ' + DIV + ' ' + num(p2) + ' = ' + num(V2, 1) + ' L.']);
      }
      V2 = Math.round(V1 * R.int(20, 80) / 100);
      if (V2 < 1) V2 = 1;
      p2 = p1 * V1 / V2;
      return number('Air in a cylinder is squeezed slowly, at a steady temperature, from ' + V1 + ' L at ' + num(p1) + ' bar absolute to ' + V2 + ' L. Find its new absolute pressure, in bar.' + dpNote(2), p2, { dp: 2, unit: 'bar', v: 'p2', g: { p1: p1, V1: V1, V2: V2 } },
        ['Less room means more pressure, so the pressure grows. Scale it by the volumes, bigger on top: p_2 = ' + num(p1) + ' ' + TIMES + ' ' + V1 + ' ' + DIV + ' ' + V2 + ' = ' + num(p2, 2) + ' bar.']);
    }
    if (L === 2) {
      V1 = R.int(4, 60) * 5; T1 = R.int(5, 30); K1 = T1 + 273;
      if (R.bool()) {
        T2 = T1 + R.int(2, 30) * 5; K2 = T2 + 273; V2 = V1 * K2 / K1;
        return number(V1 + ' L of gas at ' + T1 + ' ' + DEG + 'C is heated to ' + T2 + ' ' + DEG + 'C at a steady pressure. Find its new volume, in litres.' + dpNote(1), V2, { dp: 1, unit: 'L', v: 'V2', g: { V1: V1, T1: T1, T2: T2 } },
          ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K and ' + T2 + ' + 273 = ' + K2 + ' K.', 'Hotter gas at a steady pressure spreads out, so the volume grows. Scale it by the kelvin temperatures, bigger on top: V_2 = ' + V1 + ' ' + TIMES + ' ' + K2 + ' ' + DIV + ' ' + K1 + ' = ' + num(V2, 1) + ' L.']);
      }
      V2 = V1 + R.int(1, 30) * 5; K2 = K1 * V2 / V1; T2 = K2 - 273;
      return number(V1 + ' L of gas at ' + T1 + ' ' + DEG + 'C is heated at a steady pressure until it fills ' + V2 + ' L. Find its new temperature, in ' + DEG + 'C.' + dpNote(1), T2, { dp: 1, unit: DEG + 'C', v: 'T2', g: { V1: V1, T1: T1, V2: V2 } },
        ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K.', 'It spreads into more room at a steady pressure, so it gets hotter. Scale the kelvin temperature by the volumes, bigger on top: T_2 = ' + K1 + ' ' + TIMES + ' ' + V2 + ' ' + DIV + ' ' + V1 + ' = ' + num(K2, 2) + ' K.', 'Take off 273 for ' + DEG + 'C: ' + num(K2, 2) + ' ' + MINUS + ' 273 = ' + num(T2, 1) + ' ' + DEG + 'C.']);
    }
    p1 = R.int(10, 30) / 10; V1 = R.int(10, 80) / 100; T1 = R.int(10, 30); K1 = T1 + 273;
    var say = 'A gas at ' + num(p1) + ' bar absolute fills ' + num(V1) + ' m³ at ' + T1 + ' ' + DEG + 'C.';
    if (R.bool()) {
      V2 = Math.round(V1 * R.int(15, 60)) / 100; T2 = R.int(4, 40) * 5; K2 = T2 + 273; p2 = p1 * V1 * K2 / (K1 * V2);
      return number(say + ' It is squeezed to ' + num(V2) + ' m³ and heated to ' + T2 + ' ' + DEG + 'C. Find its new absolute pressure, in bar.' + dpNote(2), p2, { dp: 2, unit: 'bar', v: 'p2', g: { p1: p1, V1: V1, T1: T1, V2: V2, T2: T2 } },
        ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K and ' + T2 + ' + 273 = ' + K2 + ' K.', 'Less room means more pressure, so put the bigger volume on top: p_2 = ' + num(p1) + ' ' + TIMES + ' ' + num(V1) + ' ' + DIV + ' ' + num(V2) + '.',
          (K2 > K1 ? 'Heating raises the pressure too, so put the bigger temperature on top' : K2 < K1 ? 'Cooling lowers the pressure, so put the smaller temperature on top' : 'The temperature ends where it began, so its ratio is 1') +
            ': p_2 = ' + num(p1) + ' ' + TIMES + ' ' + num(V1) + ' ' + DIV + ' ' + num(V2) + ' ' + TIMES + ' ' + K2 + ' ' + DIV + ' ' + K1 + ' = ' + num(p2, 2) + ' bar.']);
    }
    do { V2 = Math.round(V1 * R.int(15, 60)) / 100; p2 = R.int(20, 120) / 10; K2 = p2 * V2 * K1 / (p1 * V1); } while (V2 <= 0 || K2 < 300 || K2 > 800);
    T2 = K2 - 273;
    return number(say + ' It is squeezed to ' + num(V2) + ' m³, and its pressure rises to ' + num(p2) + ' bar absolute. Find its new temperature, in ' + DEG + 'C.' + dpNote(1), T2, { dp: 1, unit: DEG + 'C', v: 'T2', g: { p1: p1, V1: V1, T1: T1, V2: V2, p2: p2 } },
      ['In kelvin: ' + T1 + ' + 273 = ' + K1 + ' K.',
        (p2 > p1 ? 'More pressure means hotter, so put the bigger pressure on top' : p2 < p1 ? 'Less pressure means cooler, so put the smaller pressure on top' : 'The pressure ends where it began, so its ratio is 1') + ': T_2 = ' + K1 + ' ' + TIMES + ' ' + num(p2) + ' ' + DIV + ' ' + num(p1) + '.',
        'Less room at the same pressure means cooler, so put the smaller volume on top: T_2 = ' + K1 + ' ' + TIMES + ' ' + num(p2) + ' ' + DIV + ' ' + num(p1) + ' ' + TIMES + ' ' + num(V2) + ' ' + DIV + ' ' + num(V1) + ' = ' + num(K2, 2) + ' K.',
        'Take off 273 for ' + DEG + 'C: ' + num(K2, 2) + ' ' + MINUS + ' 273 = ' + num(T2, 1) + ' ' + DEG + 'C.']);
  });
  skill('me-mech', 'me-gas-eq', 'The characteristic gas equation', { calc: true, hint: formula('pV = mRT, with p in Pa and T in kelvin.  R = c_p ' + MINUS + ' c_v') }, function (L, R) {
    var p, V, T, K, m, Rg = 287, air = ' Take R = 287 J/kg K for air.';
    if (L === 1) {
      p = R.int(10, 150) * 10; V = R.int(5, 200) / 100; K = R.int(280, 400); m = p * 1000 * V / (Rg * K);
      return number('A receiver holds ' + num(V) + ' m³ of air at ' + p + ' kPa absolute and ' + K + ' K. Find the mass of air in it, in kg.' + air + dpNote(3), m, { dp: 3, unit: 'kg', v: 'm', g: { p: p, V: V, K: K, R: Rg } },
        ['m = pV ' + DIV + ' RT = ' + (p * 1000) + ' ' + TIMES + ' ' + num(V) + ' ' + DIV + ' (287 ' + TIMES + ' ' + K + ') = ' + num(m, 3) + ' kg, with p in Pa.']);
    }
    if (L === 2) {
      p = R.int(10, 150) * 10; T = R.int(5, 80); K = T + 273;
      if (R.bool()) {
        V = R.int(5, 200) / 100; m = p * 1000 * V / (Rg * K);
        return number('A receiver holds ' + num(V) + ' m³ of air at ' + p + ' kPa absolute and ' + T + ' ' + DEG + 'C. Find the mass of air in it, in kg.' + air + dpNote(3), m, { dp: 3, unit: 'kg', v: 'm', g: { p: p, V: V, K: K, R: Rg } },
          ['T = ' + T + ' + 273 = ' + K + ' K.', 'm = pV ' + DIV + ' RT = ' + (p * 1000) + ' ' + TIMES + ' ' + num(V) + ' ' + DIV + ' (287 ' + TIMES + ' ' + K + ') = ' + num(m, 3) + ' kg.']);
      }
      m = R.int(5, 200) / 10; V = m * Rg * K / (p * 1000);
      return number('What volume does ' + num(m) + ' kg of air take up at ' + p + ' kPa absolute and ' + T + ' ' + DEG + 'C, in m³?' + air + dpNote(3), V, { dp: 3, unit: 'm³', v: 'V', g: { p: p, m: m, K: K, R: Rg } },
        ['T = ' + T + ' + 273 = ' + K + ' K.', 'V = mRT ' + DIV + ' p = ' + num(m) + ' ' + TIMES + ' 287 ' + TIMES + ' ' + K + ' ' + DIV + ' ' + (p * 1000) + ' = ' + num(V, 3) + ' m³.']);
    }
    T = R.int(5, 80); K = T + 273;
    if (R.bool()) {
      V = R.int(5, 200) / 100; do { m = R.int(5, 300) / 10; p = m * Rg * K / V / 1e5; } while (p < 1 || p > 40);
      return number('A compressed-air receiver of ' + num(V) + ' m³ holds ' + num(m) + ' kg of air at ' + T + ' ' + DEG + 'C. Find the absolute pressure in it, in bar.' + air + dpNote(2), p, { dp: 2, unit: 'bar', v: 'p', g: { m: m, V: V, K: K, R: Rg } },
        ['T = ' + T + ' + 273 = ' + K + ' K.', 'p = mRT ' + DIV + ' V = ' + num(m) + ' ' + TIMES + ' 287 ' + TIMES + ' ' + K + ' ' + DIV + ' ' + num(V) + ' = ' + num(p * 1e5, 0) + ' Pa.', 'Divide by 100 000: ' + num(p, 2) + ' bar.']);
    }
    var gas = R.pick([['air', 1.005, 0.718], ['nitrogen', 1.04, 0.743], ['oxygen', 0.918, 0.658], ['carbon dioxide', 0.846, 0.657]]), Rgas = Math.round((gas[1] - gas[2]) * 1000);
    p = R.int(10, 150) * 10; V = R.int(5, 200) / 100; m = p * 1000 * V / (Rgas * K);
    return number('A cylinder of ' + num(V) + ' m³ holds ' + gas[0] + ' at ' + p + ' kPa absolute and ' + T + ' ' + DEG + 'C. For ' + gas[0] + ', c_p = ' + num(gas[1]) + ' kJ/kg K and c_v = ' + num(gas[2]) + ' kJ/kg K. Find the mass of gas, in kg.' + dpNote(3), m, { dp: 3, unit: 'kg', v: 'cpcv', g: { p: p, V: V, K: K, R: Rgas } },
      ['R = c_p ' + MINUS + ' c_v = ' + num(gas[1]) + ' ' + MINUS + ' ' + num(gas[2]) + ' = ' + num(Rgas / 1000) + ' kJ/kg K = ' + Rgas + ' J/kg K.', 'T = ' + T + ' + 273 = ' + K + ' K.',
        'm = pV ' + DIV + ' RT = ' + (p * 1000) + ' ' + TIMES + ' ' + num(V) + ' ' + DIV + ' (' + Rgas + ' ' + TIMES + ' ' + K + ') = ' + num(m, 3) + ' kg.']);
  });
  skill('me-mech', 'me-held', 'Stress in a rod held as it cools', { calc: true, hint: formula(String.fromCharCode(963) + ' = E' + String.fromCharCode(945) + String.fromCharCode(916) + 'T, with E in MPa: 1 GPa = 1000 MPa.  force = ' + String.fromCharCode(963) + ' ' + TIMES + ' A, and MPa ' + TIMES + ' mm² gives N') }, function (L, R) {
    var SG = String.fromCharCode(963), AL = String.fromCharCode(945), DT = String.fromCharCode(916);
    var MAT = [['steel', 200, 12], ['steel', 210, 12], ['copper', 120, 17], ['aluminium alloy', 70, 23], ['brass', 100, 19]], m, dT, s, T1, T2;
    var take = function () { return ' Take E = ' + m[1] + ' GPa and ' + AL + ' = ' + m[2] + ' ' + TIMES + ' 10^{' + MINUS + '6} per ' + DEG + 'C.'; };
    var sLine = function (dp) { return 'Put E in MPa: ' + m[1] + ' GPa = ' + grouped(String(m[1] * 1000)) + ' MPa. ' + SG + ' = E' + AL + DT + 'T = ' + grouped(String(m[1] * 1000)) + ' ' + TIMES + ' ' + num(m[2] * 1e-6, 7) + ' ' + TIMES + ' ' + dT + ' = ' + (dp ? num(s, dp) : trim(s, 4)) + ' MPa.'; };
    do {
      m = R.pick(MAT); T1 = R.int(6, 40) * 5; T2 = R.int(0, 5) * 5; dT = T1 - T2; s = m[1] * 1000 * m[2] * 1e-6 * dT;
    } while (dT < 20 || s > (m[1] < 150 ? 120 : 240));
    if (L === 1) return number(an(m[0]) + ' rod is held so that it cannot shorten while it cools by ' + dT + ' ' + DEG + 'C. Find the stress locked into it, in MPa.' + take() + dpNote(1), s, { dp: 1, unit: 'MPa', v: 's', g: { E: m[1], a: m[2], dT: dT } }, [sLine(1)]);
    var said = an(m[0]) + ' tie rod is fixed between two walls at ' + T1 + ' ' + DEG + 'C and then cools to ' + T2 + ' ' + DEG + 'C, held so that it cannot shorten.';
    if (L === 2) return number(said + ' Find the stress locked into it, in MPa.' + take() + dpNote(1), s, { dp: 1, unit: 'MPa', v: 's', g: { E: m[1], a: m[2], dT: dT } },
      [DT + 'T = ' + T1 + ' ' + MINUS + ' ' + T2 + ' = ' + dT + ' ' + DEG + 'C.', sLine(1)]);
    var d = R.int(8, 40), A = Math.PI * d * d / 4, F = s * A / 1000;
    return number(said + ' It is ' + d + ' mm across. Find the pull in it, in kN.' + take() + dpNote(1), F, { dp: 1, unit: 'kN', v: 'F', g: { E: m[1], a: m[2], dT: dT, d: d } },
      [DT + 'T = ' + T1 + ' ' + MINUS + ' ' + T2 + ' = ' + dT + ' ' + DEG + 'C.', sLine(), 'A = ' + PI + ' ' + TIMES + ' ' + d + '² ' + DIV + ' 4 = ' + num(A, 2) + ' mm².', 'MPa ' + TIMES + ' mm² gives N: F = ' + SG + 'A = ' + trim(s, 4) + ' ' + TIMES + ' ' + num(A, 2) + ' = ' + num(F * 1000, 0) + ' N = ' + num(F, 1) + ' kN.']);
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
    var pair = 'The pair first, product over sum: R_p = ' + num(r2) + ' ' + TIMES + ' ' + num(r3) + ' ' + DIV + ' (' + num(r2) + ' + ' + num(r3) + ') = ' + num(rp, L === 1 ? null : 4) + k + '.';
    var tot = 'Then add the series parts: R_T = ' + num(r1) + ' + ' + num(rp, L === 1 ? null : 4) + ' + ' + num(r4) + ' = ' + num(RT, L === 1 ? null : 4) + k + '.';
    if (L === 1) return number(net + ' Find the total resistance in k' + OHM + '.', RT, { unit: 'k' + OHM, v: 'RT', g: g }, [pair, tot]);
    var cur = 'Cover I in the triangle. V sits over R, so divide: I = V ' + DIV + ' R_T = ' + V + ' ' + DIV + ' ' + num(RT, 4) + ' = ' + num(I, L === 2 ? 2 : 4) + ' mA. Volts over kilohms give milliamps.';
    var fed = 'A ' + V + ' V supply feeds a network. ' + net;
    if (L === 2) return number(fed + ' Find the supply current in mA.' + dpNote(2), I, { dp: 2, unit: 'mA', v: 'I', g: g }, [pair, tot, cur]);
    var want = R.pick(['Vp', 'Ib', 'V1']);
    var vpLine = 'The pair\'s voltage. Cover V in the triangle. I and R sit side by side, so multiply: V_p = I ' + TIMES + ' R_p = ' + num(I, 4) + ' ' + TIMES + ' ' + num(rp, 4) + ' = ' + num(Vp, want === 'Vp' ? 2 : 4) + ' V. It is only part of the supply\'s ' + V + ' V.';
    if (want === 'Vp') return number(fed + ' Find the voltage across the parallel pair.' + dpNote(2), Vp, { dp: 2, unit: 'V', v: 'Vp', g: g }, [pair, tot, cur, vpLine]);
    if (want === 'V1') {
      var V1 = I * r1;
      return number(fed + ' Find the voltage across R_1.' + dpNote(2), V1, { dp: 2, unit: 'V', v: 'V1', g: g },
        [pair, tot, cur, 'All the supply current passes through R_1. Cover V in the triangle. I and R sit side by side, so multiply: V_1 = I ' + TIMES + ' R_1 = ' + num(I, 4) + ' ' + TIMES + ' ' + num(r1) + ' = ' + num(V1, 2) + ' V.']);
    }
    var b = R.bool() ? 2 : 3, rb = b === 2 ? r2 : r3, Ib = Vp / rb;
    g.b = b;
    return number(fed + ' Find the current in R_' + b + ' in mA.' + dpNote(2), Ib, { dp: 2, unit: 'mA', v: 'Ib', g: g },
      [pair, tot, cur, vpLine, 'Both branches have that voltage. Cover I in the triangle. V sits over R, so divide: I_' + b + ' = V_p ' + DIV + ' R_' + b + ' = ' + num(Vp, 4) + ' ' + DIV + ' ' + num(rb) + ' = ' + num(Ib, 2) + ' mA.']);
  });
  skill('me-elec', 'me-int-r', 'Internal resistance', { calc: true, hint: formula('I = E ' + DIV + ' (R + r).  V = E ' + MINUS + ' Ir.  P = I²R') }, function (L, R) {
    var E = R.pick([6, 12, 24, 48]), r = R.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), load = R.int(3, 60), I, V, P;
    var bat = an(E) + ' V battery has an internal resistance of ' + num(r) + ' ' + OHM;
    var loop = 'The internal resistance is in series with the load: R + r = ' + load + ' + ' + num(r) + ' = ' + num(load + r) + ' ' + OHM + '.';
    var g = { E: E, r: r, R: load };
    I = E / (load + r);
    if (L === 1) {
      if (R.bool()) {
        do { I = R.int(1, 40) / 2; } while (I * r > 0.4 * E);
        V = E - I * r;
        return number(bat + '. It supplies ' + num(I) + ' A. Find its terminal voltage.', V, { unit: 'V', v: 'V', g: { E: E, r: r, I: I } },
          ['Some of the EMF is lost inside. Cover V in the triangle. I and R sit side by side, so multiply: Ir = ' + num(I) + ' ' + TIMES + ' ' + num(r) + ' = ' + num(I * r) + ' V.', 'V = E ' + MINUS + ' Ir = ' + E + ' ' + MINUS + ' ' + num(I * r) + ' = ' + num(V) + ' V.']);
      }
      return number(bat + ' and drives ' + an(load, true) + ' ' + OHM + ' load. Find the current.' + dpNote(2), I, { dp: 2, unit: 'A', v: 'I', g: g },
        [loop, 'I = E ' + DIV + ' (R + r) = ' + E + ' ' + DIV + ' ' + num(load + r) + ' = ' + num(I, 2) + ' A.']);
    }
    var cur = 'I = E ' + DIV + ' (R + r) = ' + E + ' ' + DIV + ' ' + num(load + r) + ' = ' + num(I, 6) + ' A.';
    if (L === 2) {
      if (R.bool()) {
        V = E - I * r;
        return number(bat + ' and drives ' + an(load, true) + ' ' + OHM + ' load. Find its terminal voltage.' + dpNote(2), V, { dp: 2, unit: 'V', v: 'Vt', g: g },
          [loop, cur, 'V = E ' + MINUS + ' Ir = ' + E + ' ' + MINUS + ' ' + num(I, 6) + ' ' + TIMES + ' ' + num(r) + ' = ' + num(V, 2) + ' V.']);
      }
      P = I * I * r;
      var pd = P < 1 ? 3 : 2;
      return number(bat + ' and drives ' + an(load, true) + ' ' + OHM + ' load. Find the power wasted as heat inside the battery.' + dpNote(pd), P, { dp: pd, unit: 'W', v: 'Pr', g: g },
        [loop, cur, 'Inside the battery: P = I²r = ' + num(I, 6) + '² ' + TIMES + ' ' + num(r) + ' = ' + num(P, pd) + ' W.']);
    }
    if (R.bool()) {
      P = I * I * load;
      return number(bat + ' and drives ' + an(load, true) + ' ' + OHM + ' motor. Find the power in the motor.' + dpNote(2), P, { dp: 2, unit: 'W', v: 'P', g: g },
        [loop, cur, 'In the load: P = I²R = ' + num(I, 6) + '² ' + TIMES + ' ' + load + ' = ' + num(P, 2) + ' W.']);
    }
    r = R.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]); load = R.int(3, 30);
    var Vs = round(E * load / (load + r), 2), Il = Vs / load, rr = (E - Vs) / Il;
    return number('A battery reads ' + E + ' V with nothing connected. With ' + an(load, true) + ' ' + OHM + ' load connected, its terminal voltage falls to ' + num(Vs) + ' V. Find its internal resistance.' + dpNote(2), rr,
      { dp: 2, unit: OHM, v: 'r', g: { E: E, V: Vs, R: load } },
      ['With nothing connected no current flows, so the reading is the EMF: E = ' + E + ' V.', 'On load, cover I in the triangle. V sits over R, so divide: I = V ' + DIV + ' R = ' + num(Vs) + ' ' + DIV + ' ' + load + ' = ' + num(Il, 4) + ' A.',
        'The volts lost inside: E ' + MINUS + ' V = ' + E + ' ' + MINUS + ' ' + num(Vs) + ' = ' + num(E - Vs) + ' V.', 'Cover R in the triangle. V sits over I, so divide: r = ' + num(E - Vs) + ' ' + DIV + ' ' + num(Il, 4) + ' = ' + num(rr, 2) + ' ' + OHM + '.']);
  });
  skill('me-elec', 'me-two-src', 'Two sources sharing a load', { calc: true, keys: [MINUS], hint: formula('E_1 = I_1 r_1 + (I_1 + I_2)R.  E_2 = I_2 r_2 + (I_1 + I_2)R.  Take one from the other, get I_1 on its own, put it into the other, then put I_2 back.  A negative current flows the other way') }, function (L, R) {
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
      return number('A battery and a charger share a load. The load takes ' + num(IL) + ' A and the charger gives I_2 = ' + num(I2) + ' A. Find the battery\'s current I_1, taking current out of the battery as positive.', I1,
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
    // The gentle way, as the lesson works it: take the first equation from the second as they stand,
    // get I_1 on its own, swap it into the first, solve for I_2, then put I_2 back.
    var dE = E2 - E1, k = r2 / r1, c = dE / r1, Pk = a1 * k + RL, Qk = E1 + a1 * c;
    var kS = k === 1 ? '' : sig(k, 6) + ' ', cS = (c > 0 ? ' ' + MINUS + ' ' : ' + ') + sig(Math.abs(c), 6);
    var swap = function (dI1) {
      return ['Take the first equation from the second, as they stand: ' + RL + ' ' + MINUS + ' ' + num(a1) + ' = ' + num(-r1) + ' for I_1, ' + num(a2) + ' ' + MINUS + ' ' + RL + ' = ' + num(r2) + ' for I_2, and ' + E2 + ' ' + MINUS + ' ' + E1 + ' = ' + num(dE) +
          '. So ' + (r1 === 1 ? MINUS : num(-r1) + ' ') + 'I_1 + ' + (r2 === 1 ? '' : num(r2) + ' ') + 'I_2 = ' + num(dE) + '.',
        'Get I_1 on its own: ' + (r1 === 1 ? '' : num(r1) + ' ') + 'I_1 = ' + (r2 === 1 ? '' : num(r2) + ' ') + 'I_2' + (dE > 0 ? ' ' + MINUS + ' ' : ' + ') + num(Math.abs(dE)) + (r1 === 1 ? '.' : ', so I_1 = ' + kS + 'I_2' + cS + '.'),
        'Put it into the first equation in place of I_1: ' + num(a1) + '(' + kS + 'I_2' + cS + ') + ' + RL + ' I_2 = ' + E1 + '.',
        'Open the bracket: ' + sig(a1 * k, 6) + ' I_2' + (c > 0 ? ' ' + MINUS + ' ' : ' + ') + sig(Math.abs(a1 * c), 6) + ' + ' + RL + ' I_2 = ' + E1 + '.',
        'Collect the I_2 terms, then ' + (c > 0 ? 'add ' : 'take away ') + sig(Math.abs(a1 * c), 6) + ' on both sides: ' + sig(Pk, 6) + ' I_2 = ' + sig(Qk, 6) + '.',
        'Divide: I_2 = ' + sig(Qk, 6) + ' ' + DIV + ' ' + sig(Pk, 6) + ' = ' + num(I2, 4) + ' A. Keep four places.',
        'Put I_2 back: I_1 = ' + (k === 1 ? '' : sig(k, 6) + ' ' + TIMES + ' ') + br(I2, 4) + cS + ' = ' + num(I1, dI1) + ' A.'];
    };
    if (L === 2) {
      return number('A battery (current I_1) and a charger (current I_2) share a load. The loop equations are ' + nb(eq1) + ' and ' + nb(eq2) + ', with the currents in amps. Find I_1.' + dpNote(2), I1,
        { dp: 2, unit: 'A', v: 'eqs', g: { a1: a1, b1: RL, c1: E1, a2: RL, b2: a2, c2: E2 } },
        swap(2).concat([chg(I1)]));
    }
    var want = R.pick(['IL', 'I1', 'VL']), dI = want === 'I1' ? 2 : 4;
    var q = an(E1) + ' V battery with ' + num(r1) + ' ' + OHM + ' internal resistance and a charger of ' + E2 + ' V EMF with ' + num(r2) + ' ' + OHM + ' internal resistance are both connected across ' + an(RL, true) + ' ' + OHM + ' load. ';
    var lines = ['Loop 1, battery and load: ' + E1 + ' = ' + num(r1) + ' I_1 + ' + RL + '(I_1 + I_2), so ' + eq1 + '.', 'Loop 2, charger and load: ' + E2 + ' = ' + num(r2) + ' I_2 + ' + RL + '(I_1 + I_2), so ' + eq2 + '.'].concat(swap(dI));
    if (want === 'I1') return number(q + 'Find the battery\'s current I_1, taking current out of the battery as positive.' + dpNote(2), I1, { dp: 2, unit: 'A', v: 'I1', g: g }, lines.concat([chg(I1)]));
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
      return ['In series the reciprocals add: ' + list.map(function (c) { return '1 ' + DIV + ' ' + num(c); }).join(' + ') + ' = ' + sig(s, 6) + '.', 'Turn it upside down: C_T = 1 ' + DIV + ' ' + sig(s, 6) + ' = ' + num(1 / s, 2) + u + '.'];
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
        var one = R.int(0, 2);
        while (cs.filter(function (x) { return x === cs[one]; }).length > 1) cs = [R.pick(LIST), R.pick(LIST), R.pick(LIST)];   // the one asked about is the only one of its size
        var c = cs[one], W = energy(c * V * V / 2);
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
    var i = R.int(0, 2);
    while (cs.filter(function (x) { return x === cs[i]; }).length > 1) cs = [R.pick(LIST), R.pick(LIST), R.pick(LIST)];
    var ser = cs.reduce(function (a, x) { return a + 1 / x; }, 0), C = 1 / ser, qu = C * V, Vk = qu / cs[i];
    return number('Capacitors of ' + names(cs) + ' are connected in series across ' + V + ' V. Find the voltage across the ' + num(cs[i]) + u + ' capacitor.' + dpNote(2), Vk, { dp: 2, unit: 'V', v: 'V-ser', g: { cs: cs, V: V, i: i } },
      [serLines(cs)[0], 'C_T = 1 ' + DIV + ' ' + sig(ser, 6) + ' = ' + sig(C, 6) + u + '.', 'In series every capacitor carries the same charge: Q = C_T V = ' + sig(C, 6) + ' ' + TIMES + ' ' + V + ' = ' + sig(qu, 6) + ' ' + MU + 'C.',
        'V = Q ' + DIV + ' C = ' + sig(qu, 6) + ' ' + DIV + ' ' + num(cs[i]) + ' = ' + num(Vk, 2) + ' V. The smallest capacitor takes the most voltage.']);
  });
  skill('me-elec', 'me-cap-mix', 'Mixed capacitor networks', { calc: true, hint: formula('C_p = C_2 + C_3.  C_T = C_1 ' + TIMES + ' C_p ' + DIV + ' (C_1 + C_p).  Q = C_T V.  V_1 = Q ' + DIV + ' C_1') }, function (L, R) {
    var u = ' ' + MU + 'F', C1 = R.pick([10, 20, 22, 30, 33, 40, 47, 50, 60, 68, 100]), C2 = R.pick([10, 15, 20, 22, 30, 33, 40, 47, 50, 60, 68, 100]), C3 = R.pick([10, 15, 20, 22, 30, 33, 40, 47, 50, 60, 68, 100]);
    var V = R.pick([12, 24, 50, 100, 200, 240]), Cp = C2 + C3, CT = C1 * Cp / (C1 + Cp), qu = CT * V, g = { C1: C1, C2: C2, C3: C3, V: V };
    var net = 'C_2 = ' + C2 + u + ' and C_3 = ' + C3 + u + ' are in parallel, and that pair is in series with C_1 = ' + C1 + u;
    var lines = ['The pair in parallel adds: C_p = ' + C2 + ' + ' + C3 + ' = ' + Cp + u + '.', 'In series with C_1, product over sum: C_T = ' + C1 + ' ' + TIMES + ' ' + Cp + ' ' + DIV + ' (' + C1 + ' + ' + Cp + ') = ' + num(CT, L === 1 ? 2 : 5) + u + '.'];
    if (L === 1) return number(net + '. Find the total capacitance.' + dpNote(2), CT, { dp: 2, unit: MU + 'F', v: 'CT', g: g }, lines);
    var big = qu >= 1000, qShow = big ? qu / 1000 : qu, qUnit = big ? 'mC' : MU + 'C';
    var qLine = 'Q = C_T V = ' + num(CT, 5) + ' ' + TIMES + ' ' + V + ' = ' + (big || L === 3 ? trim(qu, 3) : num(qu, 1)) + ' ' + MU + 'C' + (big ? ', which is ' + num(qu / 1000, 3) + ' mC.' : '.');
    var fed = net + ', all across ' + V + ' V.';
    if (L === 2) return number(fed + ' Find the charge taken from the supply, in ' + qUnit + '.' + dpNote(big ? 3 : 1), qShow, { dp: big ? 3 : 1, unit: qUnit, v: 'Q', g: g }, lines.concat([qLine]));
    var want = R.pick(['V1', 'Vp', 'Q2']), V1 = qu / C1, Vp = qu / Cp;
    var v1Line = 'C_1 and the pair are in series, so each carries Q. V_1 = Q ' + DIV + ' C_1 = ' + trim(qu, 3) + ' ' + DIV + ' ' + C1 + ' = ' + num(V1, want === 'V1' ? 2 : 3) + ' V.';
    if (want === 'V1') return number(fed + ' Find the voltage across C_1.' + dpNote(2), V1, { dp: 2, unit: 'V', v: 'V1', g: g }, lines.concat([qLine, v1Line]));
    var vpLine = 'The pair takes the rest: V_p = ' + V + ' ' + MINUS + ' ' + num(V1, 3) + ' = ' + num(Vp, want === 'Vp' ? 2 : 3) + ' V.';
    if (want === 'Vp') return number(fed + ' Find the voltage across the parallel pair.' + dpNote(2), Vp, { dp: 2, unit: 'V', v: 'Vp', g: g }, lines.concat([qLine, v1Line, vpLine]));
    var which = R.bool() ? 2 : 3, Ck = which === 2 ? C2 : C3, Qk = Ck * Vp, kBig = Qk >= 1000;
    g.k = which;
    return number(fed + ' Find the charge on C_' + which + ', in ' + (kBig ? 'mC' : MU + 'C') + '.' + dpNote(kBig ? 3 : 1), kBig ? Qk / 1000 : Qk, { dp: kBig ? 3 : 1, unit: kBig ? 'mC' : MU + 'C', v: 'Q2', g: g },
      lines.concat([qLine, v1Line, vpLine, 'Q_' + which + ' = C_' + which + ' V_p = ' + Ck + ' ' + TIMES + ' ' + num(Vp, 3) + ' = ' + num(Qk, 1) + ' ' + MU + 'C' + (kBig ? ', which is ' + num(Qk / 1000, 3) + ' mC.' : '.')]));
  });
  skill('me-elec', 'me-rc', 'The RC time constant', { calc: true, hint: formula('τ = RC, and M' + OHM + ' ' + TIMES + ' ' + MU + 'F gives seconds.  Charging: v = V(1 ' + MINUS + ' e^{' + MINUS + 't/τ}) and i = (V ' + DIV + ' R)e^{' + MINUS + 't/τ}.  Discharging: v = Ve^{' + MINUS + 't/τ}') }, function (L, R) {
    var Rk = R.pick([10, 22, 47, 100, 220, 470, 1000]), C = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]);
    var rShow = Rk >= 1000 ? num(Rk / 1000) + ' M' + OHM : num(Rk) + ' k' + OHM, cShow = num(C) + ' ' + MU + 'F';
    var ts = Rk * C / 1000, g = { R: Rk, C: C };
    var conv = (Rk >= 1000 ? 'Keep R in M' + OHM + ' and C in ' + MU + 'F.' : 'Put R in M' + OHM + ', one rung up the ladder: ' + num(Rk) + ' ' + DIV + ' 1000 = ' + num(Rk / 1000) + ' M' + OHM + '. Keep C in ' + MU + 'F.') +
      ' M' + OHM + ' ' + TIMES + ' ' + MU + 'F gives seconds, as mega and micro cancel.';
    var tauLine = 'τ = RC = ' + num(Rk / 1000) + ' ' + TIMES + ' ' + num(C) + ' = ' + num(ts) + ' s.';
    if (L === 1) {
      if (ts < 1) return number('A ' + rShow + ' resistor is in series with a ' + cShow + ' capacitor. Find the time constant in milliseconds.', ts * 1000, { unit: 'ms', v: 'tau-ms', g: g }, [conv, tauLine, 'That is ' + num(ts * 1000) + ' ms.']);
      return number('A ' + rShow + ' resistor is in series with a ' + cShow + ' capacitor. Find the time constant in seconds.', ts, { unit: 's', v: 'tau', g: g }, [conv, tauLine]);
    }
    var ms = ts < 1, tu = ms ? ts * 1000 : ts, unit = ms ? 'ms' : 's', t = Number((tu * R.pick([0.2, 0.5, 0.7, 1, 1.5, 2, 2.5, 3, 4])).toPrecision(2));
    var x = t / tu, e = Math.exp(-x), V = R.pick([5, 9, 10, 12, 24, 50, 100]);
    g.t = t; g.ms = ms; g.V = V;
    var lines = [conv, tauLine + (ms ? ' That is ' + num(tu) + ' ms.' : ''), 't ' + DIV + ' τ = ' + num(t) + ' ' + DIV + ' ' + num(tu) + ' = ' + num(x, 7) + '.', 'e^{' + MINUS + num(x, 7) + '} = ' + sig(e, 6) + '.'];
    var setup = 'A ' + cShow + ' capacitor and a ' + rShow + ' resistor are in series. ';
    if (L === 2) {
      var vc = V * (1 - e);
      return number(setup + 'The capacitor starts empty and is switched onto ' + V + ' V. Find its voltage after ' + num(t) + ' ' + unit + '.' + dpNote(2), vc, { dp: 2, unit: 'V', v: 'v-chg', g: g },
        lines.concat(['Charging: v = V(1 ' + MINUS + ' e^{' + MINUS + 't/τ}) = ' + V + ' ' + TIMES + ' (1 ' + MINUS + ' ' + sig(e, 6) + ') = ' + num(vc, 2) + ' V.']));
    }
    if (R.bool()) {
      var vd = V * e;
      return number(setup + 'The capacitor is charged to ' + V + ' V, then discharged through the resistor. Find its voltage after ' + num(t) + ' ' + unit + '.' + dpNote(2), vd, { dp: 2, unit: 'V', v: 'v-dis', g: g },
        lines.concat(['Discharging: v = Ve^{' + MINUS + 't/τ} = ' + V + ' ' + TIMES + ' ' + sig(e, 6) + ' = ' + num(vd, 2) + ' V.']));
    }
    var i0 = V / Rk, im = i0 * e, micro = im < 1, ival = micro ? im * 1000 : im;
    return number(setup + 'The capacitor starts empty and is switched onto ' + V + ' V. Find the charging current after ' + num(t) + ' ' + unit + ', in ' + (micro ? MU + 'A' : 'mA') + '.' + dpNote(2), ival, { dp: 2, unit: micro ? MU + 'A' : 'mA', v: 'i-chg', g: g },
      lines.concat(['At the start all the voltage is across R: I_0 = V ' + DIV + ' R = ' + V + ' ' + DIV + ' ' + num(Rk) + ' k' + OHM + ' = ' + num(i0, 6) + ' mA. Volts over kilohms give milliamps.'].concat(micro ? ['That is ' + trim(i0 * 1000, 4) + ' ' + MU + 'A.'] : []).concat([
        'i = I_0 e^{' + MINUS + 't/τ} = ' + (micro ? trim(i0 * 1000, 4) : num(i0, 6)) + ' ' + TIMES + ' ' + sig(e, 6) + ' = ' + num(ival, 2) + ' ' + (micro ? MU + 'A' : 'mA') + '.'])));
  });
  // Lesson 11: magnetism, induction and machines.
  skill('me-elec', 'me-flux', 'Flux density', { calc: true, hint: formula('B = Φ ' + DIV + ' A, with A in m²: cm² ' + DIV + ' 10\u202f000 gives m².  Keep Φ in mWb: mWb ' + DIV + ' m² gives mT') }, function (L, R) {
    var phi, A, B;
    if (L === 1) {
      do { phi = R.int(1, 30) / 10; A = R.pick([0.001, 0.002, 0.0025, 0.004, 0.005]); B = phi / 1000 / A; } while (B < 0.1 || B > 1.8);
      return number('A flux of ' + num(phi) + ' mWb passes through an area of ' + num(A) + ' m². Find the flux density.' + dpNote(2), B, { dp: 2, unit: 'T', v: 'm2', g: { phi: phi / 1000, A: A } },
        ['Keep the flux in mWb: mWb ' + DIV + ' m² gives mT. B = Φ ' + DIV + ' A = ' + num(phi) + ' ' + DIV + ' ' + num(A) + ' = ' + trim(B * 1000, 2) + ' mT.', 'One rung up the ladder to T: ' + trim(B * 1000, 2) + ' ' + DIV + ' 1000 = ' + num(B, 2) + ' T.']);
    }
    var cm = 'A square metre is 100 cm by 100 cm, so it holds 10000 cm², not 100.';
    if (L === 2) {
      A = R.int(5, 80);
      if (R.bool()) {
        do { phi = R.int(1, 30) / 10; A = R.int(5, 80); B = phi * 1e-3 / (A * 1e-4); } while (B < 0.05 || B > 1.8);
        return number('A flux of ' + num(phi) + ' mWb passes through a core of ' + A + ' cm² cross-section. Find the flux density in teslas.' + dpNote(2), B, { dp: 2, unit: 'T', v: 'cm2', g: { phi: phi / 1000, A: A * 1e-4 } },
          [cm, 'cm² ' + DIV + ' 10000 gives m²: ' + A + ' ' + DIV + ' 10000 = ' + num(A * 1e-4) + ' m².', 'Keep the flux in mWb: mWb ' + DIV + ' m² gives mT. B = ' + num(phi) + ' ' + DIV + ' ' + num(A * 1e-4) + ' = ' + trim(B * 1000, 2) + ' mT.',
            'One rung up the ladder to T: ' + trim(B * 1000, 2) + ' ' + DIV + ' 1000 = ' + num(B, 2) + ' T.']);
      }
      phi = R.int(2, 90) * 5; B = phi * 1e-6 / (A * 1e-4) * 1000;
      return number('A flux of ' + phi + ' ' + MU + 'Wb crosses an air gap of ' + A + ' cm². Find the flux density in millitesla.' + dpNote(2), B, { dp: 2, unit: 'mT', v: 'uWb', g: { phi: phi * 1e-6, A: A * 1e-4 } },
        [cm, 'cm² ' + DIV + ' 10000 gives m²: ' + A + ' ' + DIV + ' 10000 = ' + num(A * 1e-4) + ' m².', 'Keep the flux in ' + MU + 'Wb: ' + MU + 'Wb ' + DIV + ' m² gives ' + MU + 'T. B = ' + phi + ' ' + DIV + ' ' + num(A * 1e-4) + ' = ' + trim(B * 1000, 2) + ' ' + MU + 'T.',
          'One rung up the ladder to mT: ' + trim(B * 1000, 2) + ' ' + DIV + ' 1000 = ' + num(B, 2) + ' mT.']);
    }
    if (R.bool()) {
      var d, Amm;
      do { d = R.int(4, 20) * 5; Amm = Math.PI * d * d / 4; phi = R.int(1, 30) / 10; B = phi * 1e-3 / (Amm * 1e-6); } while (B < 0.1 || B > 1.8);
      return number('A flux of ' + num(phi) + ' mWb passes along a round pole ' + d + ' mm across. Find the flux density.' + dpNote(2), B, { dp: 2, unit: 'T', v: 'circ', g: { phi: phi / 1000, d: d } },
        ['Halve the diameter: r = ' + num(d / 2) + ' mm. A = ' + PI + 'r² = ' + PI + ' ' + TIMES + ' ' + num(d / 2) + '² = ' + num(Amm, 2) + ' mm².', 'A square metre holds 1000000 mm²: ' + num(Amm, 2) + ' ' + DIV + ' 1000000 = ' + num(Amm * 1e-6, 8) + ' m².',
          'Keep the flux in mWb: mWb ' + DIV + ' m² gives mT. B = ' + num(phi) + ' ' + DIV + ' ' + num(Amm * 1e-6, 8) + ' = ' + trim(B * 1000, 2) + ' mT.', 'One rung up the ladder to T: ' + trim(B * 1000, 2) + ' ' + DIV + ' 1000 = ' + num(B, 2) + ' T.']);
    }
    var a = R.int(4, 16) * 5, b = R.int(4, 16) * 5; B = R.int(4, 32) * 0.05; phi = B * a * b * 1e-6 * 1000;
    return number('A core ' + a + ' mm by ' + b + ' mm carries a flux density of ' + num(B) + ' T. Find the flux in mWb.' + dpNote(2), phi, { dp: 2, unit: 'mWb', v: 'find-Phi', g: { B: B, a: a, b: b } },
      ['A = ' + a + ' ' + TIMES + ' ' + b + ' = ' + (a * b) + ' mm², which is ' + num(a * b * 1e-6) + ' m².', 'Cover Φ in the triangle: Φ = B ' + TIMES + ' A = ' + num(B) + ' ' + TIMES + ' ' + num(a * b * 1e-6) + ' = ' + num(phi / 1000, 6) + ' Wb.', 'That is ' + num(phi, 2) + ' mWb.']);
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
        [m0, 'Divide B by the other two: µr = B ' + DIV + ' (µ0H). Work out the bottom first.', 'µ0H = ' + num(mu0 * 1e6, 6) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + TIMES + ' ' + H + ' = ' + sig(mu0 * H, 7) + ' T.', 'µr = ' + num(B) + ' ' + DIV + ' ' + sig(mu0 * H, 7) + ' = ' + num(mur, 1) + '. It has no unit.']);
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
        [l + ' mm = ' + num(l / 1000) + ' m.', 'Divide F by the other two: I = F ' + DIV + ' (Bl).', 'I = ' + num(F) + ' ' + DIV + ' (' + num(B) + ' ' + TIMES + ' ' + num(l / 1000) + ') = ' + num(Ii, 2) + ' A.']);
    }
    if (R.bool()) {
      var N = R.int(2, 40) * 5; l = R.int(5, 40) * 10; I = R.int(2, 30); F = N * B * I * l / 1000;
      return number('One side of a motor coil has ' + N + ' conductors, each carrying ' + I + ' A. That side is ' + l + ' mm long and lies at right angles to a field of ' + num(B) + ' T. Find the total force on that side.' + dpNote(2), F, { dp: 2, unit: 'N', v: 'coil', g: { N: N, B: B, I: I, l: l / 1000 } },
        [l + ' mm = ' + num(l / 1000) + ' m.', 'On one conductor: F = BIl = ' + num(B) + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(l / 1000) + ' = ' + num(B * I * l / 1000, 6) + ' N.', 'The ' + N + ' conductors push together: ' + N + ' ' + TIMES + ' ' + num(B * I * l / 1000, 6) + ' = ' + num(F, 2) + ' N.']);
    }
    var lc, Bm;
    do { F = R.int(1, 50) / 10; I = R.int(5, 50); lc = R.int(5, 50); Bm = F / (I * lc / 100) * 1000; } while (Bm < 50 || Bm > 1500);
    return number('A conductor carrying ' + I + ' A has ' + lc + ' cm at right angles to a field. The force on it is ' + num(F) + ' N. Find the flux density in millitesla.' + dpNote(1), Bm, { dp: 1, unit: 'mT', v: 'find-B', g: { F: F, I: I, l: lc / 100 } },
      [lc + ' cm = ' + num(lc / 100) + ' m.', 'Divide F by the other two: B = F ' + DIV + ' (Il) = ' + num(F) + ' ' + DIV + ' (' + I + ' ' + TIMES + ' ' + num(lc / 100) + ') = ' + num(Bm / 1000, 5) + ' T.', 'That is ' + num(Bm, 1) + ' mT.']);
  });
  skill('me-elec', 'me-torque', 'Torque on a coil', { calc: true, hint: formula('T = BIAN sin ' + THETA + ', with A in m².  It is greatest at 90' + DEG + ', where sin 90' + DEG + ' = 1: T = BIAN') }, function (L, R) {
    var B = R.int(2, 20) * 0.05, I = R.int(2, 40) / 2, N = R.int(1, 50) * 10, A, T;
    var Nm = 'N m';
    if (L === 1) {
      A = R.pick([0.005, 0.01, 0.012, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05]); T = B * I * A * N;
      return number('A coil of ' + N + ' turns has an area of ' + num(A) + ' m² and carries ' + num(I) + ' A in a field of ' + num(B) + ' T. Find the greatest torque on it.' + dpNote(2), T, { dp: 2, unit: Nm, v: 'T', g: { B: B, I: I, A: A, N: N } },
        ['T = BIAN sin ' + THETA + '. The greatest torque is at 90' + DEG + ', where sin 90' + DEG + ' = 1: T = BIAN = ' + num(B) + ' ' + TIMES + ' ' + num(I) + ' ' + TIMES + ' ' + num(A) + ' ' + TIMES + ' ' + N + ' = ' + num(T, 2) + ' N m.']);
    }
    if (L === 2) {
      var a = R.int(5, 30), b = R.int(5, 30); A = a * b * 1e-4; T = B * I * A * N;
      return number('A rectangular coil ' + a + ' cm by ' + b + ' cm has ' + N + ' turns. It carries ' + num(I) + ' A in a field of ' + num(B) + ' T. Find the greatest torque on it.' + dpNote(2), T, { dp: 2, unit: Nm, v: 'cm', g: { B: B, I: I, A: A, N: N } },
        ['A = ' + num(a / 100) + ' ' + TIMES + ' ' + num(b / 100) + ' = ' + num(A) + ' m². Turn the centimetres into metres first.', 'The greatest torque is at 90' + DEG + ', where sin 90' + DEG + ' = 1: T = BIAN = ' + num(B) + ' ' + TIMES + ' ' + num(I) + ' ' + TIMES + ' ' + num(A) + ' ' + TIMES + ' ' + N + ' = ' + num(T, 2) + ' N m.']);
    }
    var am, bm, want = R.bool() ? 'find-I' : 'find-B', val;
    do {
      am = R.int(10, 60) * 5; bm = R.int(10, 60) * 5; A = am * bm * 1e-6; T = R.int(1, 60);
      val = want === 'find-I' ? T / (B * A * N) : T / (I * A * N);
    } while (want === 'find-I' ? (val < 0.1 || val > 50) : (val < 0.05 || val > 1.5));
    var aLine = 'A = ' + num(am / 1000) + ' ' + TIMES + ' ' + num(bm / 1000) + ' = ' + num(A, 6) + ' m².';
    if (want === 'find-I') return number('A rectangular coil ' + am + ' mm by ' + bm + ' mm has ' + N + ' turns in a field of ' + num(B) + ' T. What current gives a greatest torque of ' + T + ' N m?' + dpNote(2), val, { dp: 2, unit: 'A', v: 'find-I', g: { B: B, T: T, A: A, N: N } },
      [aLine, 'At its greatest, sin 90' + DEG + ' = 1, so T = BIAN. Divide T by the other three: I = T ' + DIV + ' (BAN).', 'I = ' + T + ' ' + DIV + ' (' + num(B) + ' ' + TIMES + ' ' + num(A, 6) + ' ' + TIMES + ' ' + N + ') = ' + num(val, 2) + ' A.']);
    return number('A rectangular coil ' + am + ' mm by ' + bm + ' mm has ' + N + ' turns and carries ' + num(I) + ' A. Its greatest torque is ' + T + ' N m. Find the flux density.' + dpNote(3), val, { dp: 3, unit: 'T', v: 'find-B', g: { I: I, T: T, A: A, N: N } },
      [aLine, 'At its greatest, sin 90' + DEG + ' = 1, so T = BIAN. Divide T by the other three: B = T ' + DIV + ' (IAN).', 'B = ' + T + ' ' + DIV + ' (' + num(I) + ' ' + TIMES + ' ' + num(A, 6) + ' ' + TIMES + ' ' + N + ') = ' + num(val, 3) + ' T.']);
  });
  skill('me-elec', 'me-emf', 'EMF of a rotating coil', { calc: true, keys: [MINUS], hint: formula('E_max = 2' + PI + 'nNBA, with n in revolutions per second and A in m².  E = E_max sin ' + THETA + ': zero at 0' + DEG + ' and greatest at 90' + DEG + ', just as sin is') }, function (L, R) {
    var N = R.int(2, 15) * 10, B = R.int(2, 12) * 0.05, n, A, E;
    if (L === 1) {
      n = R.int(5, 50); A = R.pick([0.002, 0.004, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03]); E = 2 * Math.PI * n * N * B * A;
      return number('A coil of ' + N + ' turns and area ' + num(A) + ' m² turns at ' + n + ' rev/s in a field of ' + num(B) + ' T. Find its peak EMF.' + dpNote(1), E, { dp: 1, unit: 'V', v: 'Emax', g: { n: n, N: N, B: B, A: A } },
        ['E_max = 2' + PI + 'nNBA = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + n + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(B) + ' ' + TIMES + ' ' + num(A) + ' = ' + num(E, 1) + ' V.']);
    }
    var rpm = R.int(3, 30) * 100, cm = R.int(4, 80) * 5; n = rpm / 60; A = cm * 1e-4; E = 2 * Math.PI * n * N * B * A;
    var g = { n: n, N: N, B: B, A: A };
    var conv = [rpm + ' rev/min ' + DIV + ' 60 = ' + num(n, 4) + ' rev/s.', 'cm² ' + DIV + ' 10000 gives m²: ' + cm + ' ' + DIV + ' 10000 = ' + num(A) + ' m².'];
    var eLine = 'E_max = 2' + PI + 'nNBA = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(n, 4) + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(B) + ' ' + TIMES + ' ' + num(A) + ' = ' + num(E, L === 2 ? 1 : 3) + ' V.';
    var coil = 'A coil of ' + N + ' turns, each of ' + cm + ' cm², turns at ' + rpm + ' rev/min in a field of ' + num(B) + ' T.';
    if (L === 2) return number(coil + ' Find its peak EMF.' + dpNote(1), E, { dp: 1, unit: 'V', v: 'Emax', g: g }, conv.concat([eLine]));
    if (R.bool()) {
      var th = R.pick([15, 20, 30, 40, 45, 60, 75, 110, 120, 135, 150, 210, 225, 240, 300, 330]), s = Math.sin(th * Math.PI / 180), e = E * s;
      g.th = th;
      return number(coil + ' Find the EMF when it has turned ' + th + DEG + ' from the position where the EMF is zero.' + dpNote(1), e, { dp: 1, unit: 'V', v: 'angle', g: g },
        conv.concat([eLine, 'The EMF is zero at 0' + DEG + ' and greatest at 90' + DEG + ', and sin 0' + DEG + ' = 0, sin 90' + DEG + ' = 1. So E = E_max sin ' + THETA + ' = ' + num(E, 3) + ' ' + TIMES + ' sin ' + th + DEG + ' = ' + num(E, 3) + ' ' + TIMES + ' ' + br(s, 6) + ' = ' + num(e, 1) + ' V.'].concat(th > 180 ? ['Past 180' + DEG + ' the sides cut the field the other way, so the EMF is negative.'] : [])));
    }
    var target, ns;
    do {   // 300 to 3600 rev/min, as machines turn
      N = R.int(2, 15) * 10; B = R.int(2, 12) * 0.05; cm = R.int(4, 80) * 5; A = cm * 1e-4; target = R.int(4, 60) * 5; ns = target / (2 * Math.PI * N * B * A);
    } while (ns < 5 || ns > 60);
    conv[1] = 'cm² ' + DIV + ' 10000 gives m²: ' + cm + ' ' + DIV + ' 10000 = ' + num(A) + ' m².';
    return number('A coil of ' + N + ' turns, each of ' + cm + ' cm², turns in a field of ' + num(B) + ' T. How fast must it turn, in rev/s, for a peak EMF of ' + target + ' V?' + dpNote(2), ns, { dp: 2, unit: 'rev/s', v: 'find-n', g: { E: target, N: N, B: B, A: A } },
      [conv[1], 'Divide E_max by the rest: n = E_max ' + DIV + ' (2' + PI + 'NBA).', 'n = ' + target + ' ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(B) + ' ' + TIMES + ' ' + num(A) + ') = ' + num(ns, 2) + ' rev/s.']);
  });
  // Lesson 12: AC, sine waves and phasors.
  skill('me-elec', 'me-sine-eq', 'Sine wave equations', { calc: true, keys: [MINUS], hint: formula('v = V_m sin(ωt + φ).  f = ω ' + DIV + ' 2' + PI + '.  T = 1 ' + DIV + ' f.  degrees = radians ' + TIMES + ' 180 ' + DIV + ' ' + PI) }, function (L, R) {
    var Vm = R.pick([10, 20, 50, 100, 150, 200, 325, 340]), f = R.pick([25, 50, 60, 100, 400]), w = round(2 * Math.PI * f, 1);
    var pd = R.sign() * R.pick([10, 15, 20, 30, 40, 45, 60, 75, 90]), pr = round(pd * Math.PI / 180, 3);
    var wave = 'v = ' + Vm + ' sin(' + num(w) + 't ' + (pr < 0 ? MINUS : '+') + ' ' + num(Math.abs(pr)) + ')';
    var said = 'A voltage follows ' + nb(wave) + ', with v in volts, t in seconds and the angle in radians.', g = { Vm: Vm, w: w, phi: pr };
    var fLine = 'f = ω ' + DIV + ' 2' + PI + ' = ' + num(w) + ' ' + DIV + ' ' + num(2 * Math.PI, 5) + ' = ' + num(w / (2 * Math.PI), L === 1 ? 1 : 3) + ' Hz.';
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
    var lagWhy = 'The lag is the angle between the supply and V_C in the voltage triangle. V_R is opposite it and V_C is next to it, so cover T in TOA: tan = V_R ' + DIV + ' V_C. The same current flows through both, so that is R ' + DIV + ' X_C.';
    var zLine = function (dp) { return 'Z = ' + ROOT + '(R² + X_C²) = ' + ROOT + '(' + num(r) + '² + ' + num(xc, L === 1 ? null : 3) + '²) = ' + num(z, dp) + ' ' + OHM + '.'; };
    if (L === 1) {
      r = R.int(5, 100) * 10; xc = R.int(5, 100) * 10; z = Math.sqrt(r * r + xc * xc);
      var given = an(r) + ' ' + OHM + ' resistor is in series with a capacitor whose reactance is ' + xc + ' ' + OHM + '.', g1 = { R: r, XC: xc };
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
    var xLine = 'X_C = 1 ' + DIV + ' (2' + PI + 'fC) = 1 ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(C) + ' ' + TIMES + ' 10^{' + MINUS + '6}) = ' + num(xc, 3) + ' ' + OHM + '.';
    var circ = an(r) + ' ' + OHM + ' resistor and a ' + num(C) + ' ' + MU + 'F capacitor are in series across a ' + V + ' V, ' + f + ' Hz supply. The output is taken across the capacitor.';
    if (L === 2) return number(circ + ' Find the impedance.' + dpNote(1), z, { dp: 1, unit: OHM, v: 'Z', g: g }, [xLine, zLine(1)]);
    if (R.bool()) {
      var vc = V * xc / z;
      return number(circ + ' Find the output voltage.' + dpNote(2), vc, { dp: 2, unit: 'V', v: 'Vc', g: g },
        [xLine, zLine(3), 'The same current flows through R and C, so C takes its share of the supply, X_C out of Z.', 'V_C = V ' + TIMES + ' X_C ' + DIV + ' Z = ' + V + ' ' + TIMES + ' ' + num(xc, 3) + ' ' + DIV + ' ' + num(z, 3) + ' = ' + num(vc, 2) + ' V.']);
    }
    var lag = Math.atan(r / xc) * 180 / Math.PI;
    return number(circ + ' By how many degrees does the output lag the input?' + dpNote(1), lag, { dp: 1, unit: DEG, v: 'lag', g: g },
      [xLine, lagWhy, 'tan^{' + MINUS + '1}(' + r + ' ' + DIV + ' ' + num(xc, 3) + ') = ' + num(lag, 1) + DEG + '.']);
  });
  skill('me-elec', 'me-phasor', 'Adding sine waves as phasors', { calc: true, keys: [MINUS], hint: rule('Exactly 90' + DEG + ' apart, the two peaks are the short sides of a right-angled triangle: the size is ' + ROOT + '(a² + b²) and the angle tan^{' + MINUS + '1}(b ' + DIV + ' a). For any other gap, split each wave into a horizontal part, V cos ' + PHI + ', and an upright part, V sin ' + PHI + '. Add the parts, or subtract them. The size is ' + ROOT + '(x² + y²). The angle is tan^{' + MINUS + '1}(y ' + DIV + ' x), with 180' + DEG + ' added or taken away when x is negative.') }, function (L, R) {
    var A, B, a, b, sub, x, y, size, ang;
    var wave = function (amp, deg) { return amp + ' sin(ωt' + (deg ? ' ' + (deg < 0 ? MINUS : '+') + ' ' + Math.abs(deg) + DEG : '') + ')'; };
    if (L === 1) {
      A = R.int(2, 30) * 5; B = R.int(2, 30) * 5; b = R.bool() ? 90 : -90; size = Math.sqrt(A * A + B * B);
      var two = nb('v_1 = ' + wave(A, 0)) + ' and ' + nb('v_2 = ' + wave(B, b));   // each wave kept whole, the pair free to wrap
      if (R.bool()) return number('Two voltages ' + two + ' are added. Find the amplitude of the sum.' + dpNote(1), size, { dp: 1, unit: 'V', v: 'size90', g: { A: A, a: 0, B: B, b: b, sub: false } },
        ['They are exactly 90' + DEG + ' apart, so the two peaks are the short sides of a right-angled triangle, and the sum is the long side.', 'Size = ' + ROOT + '(' + A + '² + ' + B + '²) = ' + ROOT + (A * A + B * B) + ' = ' + num(size, 1) + ' V.']);
      ang = Math.atan(B / A) * 180 / Math.PI * (b < 0 ? -1 : 1);
      return number('Two voltages ' + two + ' are added. Find the phase angle of the sum in degrees, negative if it lags.' + dpNote(1), ang, { dp: 1, unit: DEG, v: 'phase90', g: { A: A, a: 0, B: B, b: b, sub: false } },
        ['v_1 lies along the horizontal and v_2 points straight ' + (b > 0 ? 'up' : 'down') + '.', 'tan^{' + MINUS + '1}(' + B + ' ' + DIV + ' ' + A + ') = ' + num(Math.abs(ang), 1) + DEG + ', ' + (b > 0 ? 'above the horizontal, so it leads: ' : 'below the horizontal, so it lags: ') + num(ang, 1) + DEG + '.']);
    }
    do {
      A = R.int(4, 30) * 5; B = R.int(4, 30) * 5; a = R.int(-18, 18) * 5; b = R.int(-18, 18) * 5; sub = L === 3 && R.bool();
      var s = sub ? -1 : 1;
      x = A * Math.cos(rad(a)) + s * B * Math.cos(rad(b)); y = A * Math.sin(rad(a)) + s * B * Math.sin(rad(b));
      size = Math.hypot(x, y); ang = Math.atan2(y, x) * 180 / Math.PI;
    } while (a === b || Math.abs(x) < 2 || size < 5 || Math.abs(Math.abs(ang) - 180) < 0.5 || Math.abs(round(ang, 1)) < 0.05);
    var g = { A: A, a: a, B: B, b: b, sub: sub }, op = sub ? MINUS : '+';
    var pair = nb('v_1 = ' + wave(A, a)) + ' and ' + nb('v_2 = ' + wave(B, b));
    var ax = A * Math.cos(rad(a)), bx = B * Math.cos(rad(b)), ay = A * Math.sin(rad(a)), by = B * Math.sin(rad(b));
    var tf = function (fn, d) { return fn + (d < 0 ? '(' + num(d) + DEG + ')' : ' ' + d + DEG); };
    // The sums as the shown parts add up, so each line's arithmetic checks to the last place.
    var sx = sub ? -1 : 1, xs = round(round(ax, 3) + sx * round(bx, 3), 3), ys = round(round(ay, 3) + sx * round(by, 3), 3);
    var parts = ['Horizontal parts: ' + A + ' ' + tf('cos', a) + ' ' + op + ' ' + B + ' ' + tf('cos', b) + ' = ' + num(ax, 3) + ' ' + op + ' ' + br(bx, 3) + ' = ' + num(xs, 3) + '.',
      'Upright parts: ' + A + ' ' + tf('sin', a) + ' ' + op + ' ' + B + ' ' + tf('sin', b) + ' = ' + num(ay, 3) + ' ' + op + ' ' + br(by, 3) + ' = ' + num(ys, 3) + '.'];
    var sizeLine = 'Size = ' + ROOT + '(' + br(xs, 3) + '² + ' + br(ys, 3) + '²) = ' + num(size, 1) + ' V.';
    if (L === 2) return number('Two voltages ' + pair + ' are added. Find the amplitude of the sum.' + dpNote(1), size, { dp: 1, unit: 'V', v: 'size', g: g }, parts.concat([sizeLine]));
    var what = sub ? 'v_1 ' + MINUS + ' v_2' : 'v_1 + v_2';
    if (R.bool()) return number('Two voltages are ' + pair + '. Find the amplitude of ' + nb(what) + '.' + dpNote(1), size, { dp: 1, unit: 'V', v: 'size', g: g },
      parts.concat([sizeLine]));
    var t0 = Math.atan(y / x) * 180 / Math.PI;
    var angLines = ['tan^{' + MINUS + '1}(' + num(ys, 3) + ' ' + DIV + ' ' + br(xs, 3) + ') = ' + num(t0, 1) + DEG + '.'];
    if (x < 0) angLines.push('The horizontal part is negative, so the phasor points to the left. ' + (y >= 0 ? 'Add 180' + DEG : 'Take away 180' + DEG) + ': ' + num(ang, 1) + DEG + '.');
    angLines.push((ang < 0 ? 'Negative, so the result lags by ' : 'Positive, so the result leads by ') + num(Math.abs(ang), 1) + DEG + '.');
    return number('Two voltages are ' + pair + '. Find the phase angle of ' + nb(what) + ' in degrees, negative if it lags.' + dpNote(1), ang, { dp: 1, unit: DEG, v: 'phase', g: g }, parts.concat(angLines));
  });

  // ---------- the electrical curriculum, Module 1: DC theory (docs/courses/electrical/CURRICULUM.md) ----------
  // Worked as Dan's lessons work them (CLAUDE.md, How to explain): one action a line, the numbers
  // written in again; a triangle for Q = It, W = QV, V = IR, P = VI and E = Pt (cover the one you
  // want: side by side multiplies, one over the other divides); a rule stated in one line where a
  // corner would hold a power (P = I²R, P = V² ÷ R). Each lesson's Practice tab asks these.
  // Supplies are DC or single-phase only (12, 24, 48, 110, 230 V): on board 440 V and 115 V are
  // three-phase, where P = VI alone does not hold (Module 7), so they are never used here.
  var STEP_RUNG = { p: -12, n: -9, µ: -6, m: -3, '': 0, k: 3, M: 6, G: 9 };
  function rungs(from, to) { return (STEP_RUNG[from] - STEP_RUNG[to]) / 3; }
  // "4.7 kΩ to Ω" in words: how many rungs, which way, and the sum.
  function ladder(v, from, to, unit) {
    var n = rungs(from, to), k = Math.pow(1000, Math.abs(n)), out = n > 0 ? v * k : v / k;
    var times = Math.abs(n) === 1 ? '1000' : Math.abs(n) === 2 ? '1000 twice (1 000 000)' : '1000 three times';
    return { value: out, lines: [
      from + unit + ' is ' + (Math.abs(n) === 1 ? 'one rung' : Math.abs(n) === 2 ? 'two rungs' : 'three rungs') + (n > 0 ? ' above ' : ' below ') + to + unit + ' on the prefix ladder.',
      (n > 0 ? 'Going down the ladder, multiply by ' : 'Going up the ladder, divide by ') + times + ': ' + num(v) + ' ' + (n > 0 ? TIMES : DIV) + ' ' + num(k) + '.',
      '= ' + num(out, places(out, 9)) + ' ' + to + unit + '.'] };
  }
  skill('ee-dc', 'ee-charge', 'Charge, current and time', { calc: true, hint: formula('Q = It.  The triangle: Q on top, I and t side by side') }, function (L, R) {
    var I, t, Q, m;
    if (L === 1) {
      I = R.int(1, 20) / 2; t = R.int(2, 60) * 2; Q = I * t;
      return number('A current of ' + num(I) + ' A flows for ' + t + ' seconds. How much charge passes?', Q, { unit: 'C', v: 'Q', g: { I: I, t: t } },
        ['Cover Q in the triangle. I and t sit side by side, so multiply: Q = I ' + TIMES + ' t.', 'Put in the numbers: Q = ' + num(I) + ' ' + TIMES + ' ' + t + '.', 'Q = ' + num(Q) + ' C.']);
    }
    if (L === 2) {
      m = R.int(2, 15); I = R.int(1, 12) / 2; Q = I * m * 60;
      if (R.bool()) return number('A charge of ' + num(Q) + ' C passes in ' + m + ' minutes. Find the current.', I, { unit: 'A', v: 'I', g: { Q: Q, m: m } },
        ['Turn the time into seconds: ' + m + ' ' + TIMES + ' 60 = ' + (m * 60) + ' s.', 'Cover I in the triangle. Q sits over t, so divide: I = Q ' + DIV + ' t.', 'I = ' + num(Q) + ' ' + DIV + ' ' + (m * 60) + ' = ' + num(I) + ' A.']);
      return number('A current of ' + num(I) + ' A carries ' + num(Q) + ' C. How many minutes does that take?', m, { unit: 'min', v: 't', g: { Q: Q, I: I } },
        ['Cover t in the triangle. Q sits over I, so divide: t = Q ' + DIV + ' I.', 't = ' + num(Q) + ' ' + DIV + ' ' + num(I) + ' = ' + num(m * 60) + ' s.', 'Turn seconds into minutes: ' + num(m * 60) + ' ' + DIV + ' 60 = ' + m + ' min.']);
    }
    var mA = R.pick([100, 200, 250, 400, 500, 750, 800, 1500]), h = R.int(1, 8);
    Q = mA / 1000 * h * 3600;
    return number('A charger delivers ' + mA + ' mA for ' + h + ' hour' + (h > 1 ? 's' : '') + '. How much charge is that, in coulombs?', Q, { unit: 'C', v: 'mAh', g: { mA: mA, h: h } },
      ['Turn milliamps into amps. A is one rung up the ladder, so divide by 1000: ' + mA + ' ' + DIV + ' 1000 = ' + num(mA / 1000) + ' A.', 'Turn hours into seconds: ' + h + ' ' + TIMES + ' 3600 = ' + (h * 3600) + ' s.',
        'Cover Q in the triangle. I and t sit side by side, so multiply: Q = ' + num(mA / 1000) + ' ' + TIMES + ' ' + (h * 3600) + '.', 'Q = ' + num(Q) + ' C.']);
  });
  skill('ee-dc', 'ee-volt', 'Volts: energy for each coulomb', { calc: true, hint: formula('W = QV.  The triangle: W on top, Q and V side by side') }, function (L, R) {
    var Q, V, W;
    if (L === 1) {
      Q = R.int(2, 40); V = R.pick([1.5, 3, 5, 9, 12, 24]); W = Q * V;
      return number('A ' + num(V) + ' V battery moves ' + Q + ' C of charge round a circuit. How much energy does it give them?', W, { unit: 'J', v: 'W', g: { Q: Q, V: V } },
        ['A volt is a joule for every coulomb. Cover W in the triangle. Q and V sit side by side, so multiply: W = Q ' + TIMES + ' V.', 'W = ' + Q + ' ' + TIMES + ' ' + num(V) + '.', 'W = ' + num(W) + ' J.']);
    }
    if (L === 2) {
      Q = R.int(2, 30) / 2; V = R.pick([1.5, 2, 6, 9, 12, 24, 48]); W = Q * V;
      return number('A source gives ' + num(W) + ' J of energy to ' + num(Q) + ' C of charge. What is its voltage?', V, { unit: 'V', v: 'V', g: { Q: Q, W: W } },
        ['Cover V in the triangle. W sits over Q, so divide: V = W ' + DIV + ' Q.', 'V = ' + num(W) + ' ' + DIV + ' ' + num(Q) + '.', 'V = ' + num(V) + ' V.']);
    }
    V = R.pick([12, 24, 48, 110, 230]); Q = R.int(2, 40) * 5; W = Q * V;
    return number('A load takes ' + num(W / 1000) + ' kJ of energy from ' + Q + ' C of charge. What voltage is across it?', V, { unit: 'V', v: 'kJ', g: { Q: Q, W: W } },
      ['Turn kilojoules into joules. Going down a rung, multiply by 1000: ' + num(W / 1000) + ' ' + TIMES + ' 1000 = ' + num(W) + ' J.', 'Cover V in the triangle. W sits over Q, so divide: V = W ' + DIV + ' Q.', 'V = ' + num(W) + ' ' + DIV + ' ' + Q + ' = ' + V + ' V.']);
  });
  // Prefix conversions: the answer must be typed in the unit asked for (strict), so typing the
  // question's own figure and unit back is not taken as converting it.
  skill('ee-dc', 'ee-prefix', 'Prefix conversions', { calc: false, hint: rule('Each rung of the ladder is ' + TIMES + ' 1000: G, M, k, the plain unit, m, ' + MU + ', n, p. Going down a rung, multiply by 1000. Going up, divide.') }, function (L, R) {
    var c;
    if (L === 1) c = R.pick([
      [R.pick([1.5, 2.2, 4.7, 6.8, 10, 33]), 'k', '', OHM], [R.pick([250, 500, 750, 30, 15]), 'm', '', 'A'], [R.pick([2400, 3000, 1500, 750]), '', 'k', 'W'],
      [R.pick([0.5, 0.25, 0.04, 1.2]), '', 'm', 'A'], [R.pick([11, 33, 3.3, 0.4]), 'k', '', 'V']]);
    else if (L === 2) c = R.pick([
      [R.pick([470, 100, 220, 47]), 'n', MU, 'F'], [R.pick([2.2, 1, 4.7, 10]), 'M', 'k', OHM], [R.pick([15000, 2500, 50000]), '', 'k', 'Hz'],
      [R.pick([0.015, 0.0047, 0.2]), '', 'm', 'V'], [R.pick([330, 47, 680]), MU, 'm', 'A']]);
    else c = R.pick([
      [R.pick([4.7, 2.2, 1.5]), 'M', '', OHM], [R.pick([350, 75, 20]), MU, '', 'A'], [R.pick([0.0022, 0.00047]), '', MU, 'F'],
      [R.pick([2.4, 0.9, 1.8]), 'G', 'M', 'Hz'], [R.pick([1200, 4700]), 'p', 'n', 'F']]);
    var w = ladder(c[0], c[1], c[2], c[3]);
    var p = number('Write ' + num(c[0]) + ' ' + c[1] + c[3] + ' in ' + (c[2] + c[3]) + '.', w.value, { unit: c[2] + c[3], v: c[1] + '>' + c[2], g: { v: c[0] } }, w.lines);
    p.strict = true;
    return p;
  });
  skill('ee-dc', 'ee-ohm', 'Ohm\'s law with the triangle', { calc: true, hint: formula('V = IR.  The triangle: V on top, I and R side by side') }, function (L, R) {
    var V, I, r;
    if (L === 1) {
      I = R.int(2, 12); r = R.int(2, 25); V = I * r;
      return number('A current of ' + I + ' A flows through a ' + r + ' ' + OHM + ' resistor. Find the voltage across it.', V, { unit: 'V', v: 'V', g: { I: I, R: r } },
        ['Cover V in the triangle. I and R sit side by side, so multiply: V = I ' + TIMES + ' R.', 'V = ' + I + ' ' + TIMES + ' ' + r + '.', 'V = ' + V + ' V.']);
    }
    if (L === 2) {
      V = R.pick([5, 9, 12, 24, 48, 110, 230]);
      if (R.bool()) {
        r = R.int(4, 120);
        return number('A ' + r + ' ' + OHM + ' heater element is connected across ' + V + ' V. Find the current.' + dpNote(2), V / r, { dp: 2, unit: 'A', v: 'I', g: { V: V, R: r } },
          ['Cover I in the triangle. V sits over R, so divide: I = V ' + DIV + ' R.', 'I = ' + V + ' ' + DIV + ' ' + r + '.', 'I = ' + num(V / r, 2) + ' A.']);
      }
      I = R.int(1, 30) / 2;
      return number('A load on ' + V + ' V draws ' + num(I) + ' A. Find its resistance.' + dpNote(2), V / I, { dp: 2, unit: OHM, v: 'R', g: { V: V, I: I } },
        ['Cover R in the triangle. V sits over I, so divide: R = V ' + DIV + ' I.', 'R = ' + V + ' ' + DIV + ' ' + num(I) + '.', 'R = ' + num(V / I, 2) + ' ' + OHM + '.']);
    }
    r = R.pick([1, 1.5, 2.2, 3.3, 4.7, 6.8, 10]);
    if (R.bool()) {
      V = R.pick([5, 9, 12, 24]);
      return number('A ' + num(r) + ' k' + OHM + ' resistor sits across ' + V + ' V. Find the current, in mA.' + dpNote(2), V / r, { dp: 2, unit: 'mA', v: 'I-k', g: { V: V, R: r } },
        ['Turn k' + OHM + ' into ' + OHM + '. Going down a rung, multiply by 1000: ' + num(r) + ' ' + TIMES + ' 1000 = ' + num(r * 1000) + ' ' + OHM + '.', 'Cover I in the triangle. V sits over R, so divide: I = ' + V + ' ' + DIV + ' ' + num(r * 1000) + ' = ' + num(V / r / 1000, 6) + ' A.',
          'Turn A into mA. Going down a rung, multiply by 1000: ' + num(V / r / 1000, 6) + ' ' + TIMES + ' 1000 = ' + num(V / r, 2) + ' mA.']);
    }
    I = R.int(2, 40);
    return number('A ' + num(r) + ' k' + OHM + ' resistor carries ' + I + ' mA. Find the voltage across it.', r * I, { dp: places(r * I, 2), unit: 'V', v: 'V-k', g: { I: I, R: r } },
      ['Turn mA into A. Going up a rung, divide by 1000: ' + I + ' ' + DIV + ' 1000 = ' + num(I / 1000) + ' A.', 'Turn k' + OHM + ' into ' + OHM + ': ' + num(r) + ' ' + TIMES + ' 1000 = ' + num(r * 1000) + ' ' + OHM + '.',
        'Cover V in the triangle. I and R sit side by side, so multiply: V = ' + num(I / 1000) + ' ' + TIMES + ' ' + num(r * 1000) + '.', 'V = ' + num(r * I) + ' V.']);
  });
  skill('ee-dc', 'ee-cond', 'Conductance', { calc: true, hint: formula('G = 1 ' + DIV + ' R, in siemens (S)') }, function (L, R) {
    var r, G;
    if (L === 1) {
      r = R.pick([2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80, 100, 125, 200]); G = 1 / r;
      return number('What is the conductance of a ' + r + ' ' + OHM + ' resistor?', G, { unit: 'S', v: 'G', g: { R: r } },
        ['Conductance is resistance turned upside down: G = 1 ' + DIV + ' R.', 'G = 1 ' + DIV + ' ' + r + '.', 'G = ' + num(G) + ' S.']);
    }
    if (L === 2) {
      r = R.pick([1, 2, 2.5, 4, 5, 8, 10, 20, 25, 50]); G = 1 / r;
      return number('A coil has ' + num(r) + ' k' + OHM + '. What is its conductance, in mS?', G, { unit: 'mS', v: 'G-k', g: { R: r } },
        ['Turn k' + OHM + ' into ' + OHM + ': ' + num(r) + ' ' + TIMES + ' 1000 = ' + num(r * 1000) + ' ' + OHM + '.', 'G = 1 ' + DIV + ' R = 1 ' + DIV + ' ' + num(r * 1000) + ' = ' + num(G / 1000, 6) + ' S.',
          'Turn S into mS. Going down a rung, multiply by 1000: ' + num(G / 1000, 6) + ' ' + TIMES + ' 1000 = ' + num(G) + ' mS.']);
    }
    G = R.pick([0.2, 0.25, 0.5, 2, 4, 5]); var V = R.pick([12, 24, 48]);
    return number('A load has a conductance of ' + num(G) + ' S and sits across ' + V + ' V. Find the current.', G * V, { unit: 'A', v: 'I', g: { G: G, V: V } },
      ['Turn conductance back into resistance: R = 1 ' + DIV + ' G = 1 ' + DIV + ' ' + num(G) + ' = ' + num(1 / G) + ' ' + OHM + '.', 'Cover I in the VIR triangle. V sits over R, so divide: I = ' + V + ' ' + DIV + ' ' + num(1 / G) + '.', 'I = ' + num(G * V) + ' A.']);
  });
  skill('ee-dc', 'ee-power', 'Power three ways', { calc: true, hint: formula('P = VI (the triangle: P on top, V and I side by side).  P = I²R.  P = V² ' + DIV + ' R') }, function (L, R) {
    var V = R.pick([12, 24, 48, 110, 230]), I, r, P;
    if (L === 1) {
      I = R.int(1, 26) / 2; P = V * I;
      return number('A load on ' + V + ' V draws ' + num(I) + ' A. Find its power.', P, { unit: 'W', v: 'VI', g: { V: V, I: I } },
        ['Cover P in the triangle. V and I sit side by side, so multiply: P = V ' + TIMES + ' I.', 'P = ' + V + ' ' + TIMES + ' ' + num(I) + '.', 'P = ' + num(P) + ' W.']);
    }
    if (L === 2) {
      r = R.int(2, 40);
      if (R.bool()) {
        I = R.int(2, 15); P = I * I * r;
        return number('A current of ' + I + ' A flows through ' + r + ' ' + OHM + '. How much power turns to heat?', P, { unit: 'W', v: 'I2R', g: { I: I, R: r } },
          ['Use the rule P = I²R: square the current, then multiply by the resistance.', 'Square the current: ' + I + '² = ' + (I * I) + '.', 'Multiply by the resistance: ' + (I * I) + ' ' + TIMES + ' ' + r + ' = ' + P + ' W.']);
      }
      V = R.pick([12, 24, 48, 110, 230]); P = V * V / r;
      return number('A ' + r + ' ' + OHM + ' element sits across ' + V + ' V. Find its power.' + dpNote(1), P, { dp: 1, unit: 'W', v: 'V2R', g: { V: V, R: r } },
        ['Use the rule P = V² ' + DIV + ' R: square the voltage, then divide by the resistance.', 'Square the voltage: ' + V + '² = ' + (V * V) + '.', 'Divide by the resistance: ' + (V * V) + ' ' + DIV + ' ' + r + ' = ' + num(P, 1) + ' W.']);
    }
    P = R.pick([0.5, 1, 1.5, 2, 2.4, 3, 6, 7.5, 9]); V = R.pick([48, 110, 230]);
    if (R.bool()) return number('A ' + num(P) + ' kW load runs on ' + V + ' V. Find its current.' + dpNote(2), P * 1000 / V, { dp: 2, unit: 'A', v: 'I', g: { P: P, V: V } },
      ['Turn kW into W. Going down a rung, multiply by 1000: ' + num(P) + ' ' + TIMES + ' 1000 = ' + num(P * 1000) + ' W.', 'Cover I in the triangle. P sits over V, so divide: I = P ' + DIV + ' V.', 'I = ' + num(P * 1000) + ' ' + DIV + ' ' + V + ' = ' + num(P * 1000 / V, 2) + ' A.']);
    return number('A ' + num(P) + ' kW heater runs on ' + V + ' V. Find the resistance of its element.' + dpNote(2), V * V / (P * 1000), { dp: 2, unit: OHM, v: 'R', g: { P: P, V: V } },
      ['Turn kW into W: ' + num(P) + ' ' + TIMES + ' 1000 = ' + num(P * 1000) + ' W.', 'Use the rule R = V² ' + DIV + ' P (P = V² ' + DIV + ' R turned round): square the voltage, then divide by the power.', 'Square the voltage: ' + V + '² = ' + (V * V) + '.', 'Divide by the power: ' + (V * V) + ' ' + DIV + ' ' + num(P * 1000) + ' = ' + num(V * V / (P * 1000), 2) + ' ' + OHM + '.']);
  });
  skill('ee-dc', 'ee-kwh', 'Energy and the bill', { calc: true, hint: formula('E = Pt (the triangle: E on top, P and t side by side).  kWh = kW ' + TIMES + ' hours.  Cost = kWh ' + TIMES + ' price for each kWh') }, function (L, R) {
    var P, h, E, price, m;
    if (L === 1) {
      P = R.int(1, 12) / 2; h = R.int(2, 10); E = P * h;
      return number('A ' + num(P) + ' kW heater runs for ' + h + ' hours. How much energy does it use, in kWh?', E, { unit: 'kWh', v: 'kWh', g: { P: P, h: h } },
        ['Cover E in the triangle. P and t sit side by side, so multiply: E = P ' + TIMES + ' t.', 'With P in kW and t in hours, E comes out in kWh: ' + num(P) + ' ' + TIMES + ' ' + h + '.', 'E = ' + num(E) + ' kWh.']);
    }
    if (L === 2) {
      P = R.pick([0.5, 1, 1.5, 2, 2.5, 3]); h = R.int(1, 8); price = R.int(20, 34); E = P * h;
      return number('A ' + num(P) + ' kW appliance runs for ' + h + ' hour' + (h > 1 ? 's' : '') + '. Electricity costs ' + price + 'p for each kWh (a practice price). What does it cost, in pence?' + dpNote(1), E * price, { dp: 1, unit: 'p', v: 'cost', g: { P: P, h: h, price: price } },
        ['Find the energy. Cover E in the triangle: E = P ' + TIMES + ' t = ' + num(P) + ' ' + TIMES + ' ' + h + ' = ' + num(E) + ' kWh.', 'Each kWh costs ' + price + 'p, so multiply: ' + num(E) + ' ' + TIMES + ' ' + price + '.', 'Cost = ' + num(E * price, 1) + 'p.']);
    }
    P = R.pick([60, 100, 400, 750, 1200, 2000]); m = R.pick([15, 30, 45, 90]);
    E = P * m * 60;
    return number('A ' + P + ' W load runs for ' + m + ' minutes. How much energy is that, in kJ?', E / 1000, { unit: 'kJ', v: 'J', g: { P: P, m: m } },
      ['Turn minutes into seconds: ' + m + ' ' + TIMES + ' 60 = ' + (m * 60) + ' s.', 'Cover E in the triangle. P and t sit side by side, so multiply: E = ' + P + ' ' + TIMES + ' ' + (m * 60) + ' = ' + num(E) + ' J.',
        'Turn J into kJ. Going up a rung, divide by 1000: ' + num(E) + ' ' + DIV + ' 1000 = ' + num(E / 1000) + ' kJ.']);
  });
  skill('ee-dc', 'ee-eff', 'Efficiency', { calc: true, hint: formula('efficiency = power out ' + DIV + ' power in ' + TIMES + ' 100%.  Losses = power in ' + MINUS + ' power out') }, function (L, R) {
    var Pin, Pout, eta;
    if (L === 1) {
      Pin = R.pick([200, 400, 500, 800, 1000, 2000]); eta = R.pick([50, 60, 75, 80, 85, 90, 95]); Pout = Pin * eta / 100;
      return number('A motor takes ' + Pin + ' W and gives out ' + num(Pout) + ' W at its shaft. What is its efficiency?', eta, { unit: '%', v: 'eta', g: { Pin: Pin, Pout: Pout } },
        ['Efficiency is the share of the power in that comes out as useful power: power out ' + DIV + ' power in.', num(Pout) + ' ' + DIV + ' ' + Pin + ' = ' + num(eta / 100) + '.', 'Times 100 for a percentage: ' + eta + '%.']);
    }
    if (L === 2) {
      Pin = R.pick([1.5, 2, 3, 4, 5.5, 7.5]); eta = R.pick([80, 84, 88, 90, 92]); Pout = Pin * eta / 100;
      if (R.bool()) return number('A ' + num(Pin) + ' kW input feeds a drive that is ' + eta + '% efficient. Find the output power, in kW.' + dpNote(2), Pout, { dp: 2, unit: 'kW', v: 'out', g: { Pin: Pin, eta: eta } },
        ['Turn the percentage into a decimal: ' + eta + ' ' + DIV + ' 100 = ' + num(eta / 100) + '.', 'Power out = power in ' + TIMES + ' efficiency = ' + num(Pin) + ' ' + TIMES + ' ' + num(eta / 100) + '.', 'Power out = ' + num(Pout, 2) + ' kW.']);
      return number('A ' + num(Pin) + ' kW input feeds a drive that is ' + eta + '% efficient. How much power is lost as heat, in kW?' + dpNote(2), Pin - Pout, { dp: 2, unit: 'kW', v: 'loss', g: { Pin: Pin, eta: eta } },
        ['Find the power out: ' + num(Pin) + ' ' + TIMES + ' ' + num(eta / 100) + ' = ' + num(Pout, 3) + ' kW.', 'Losses = power in ' + MINUS + ' power out = ' + num(Pin) + ' ' + MINUS + ' ' + num(Pout, 3) + '.', 'Losses = ' + num(Pin - Pout, 2) + ' kW.']);
    }
    Pout = R.pick([3, 5.5, 7.5, 11, 15, 22]); eta = R.pick([82, 86, 88, 90, 91]); Pin = Pout / (eta / 100);
    return number('A motor gives ' + num(Pout) + ' kW at its shaft and is ' + eta + '% efficient. What power does it take from the supply, in kW?' + dpNote(2), Pin, { dp: 2, unit: 'kW', v: 'in', g: { Pout: Pout, eta: eta } },
      ['Power in is more than power out, so divide by the efficiency.', 'Turn the percentage into a decimal: ' + eta + ' ' + DIV + ' 100 = ' + num(eta / 100) + '.', 'Power in = ' + num(Pout) + ' ' + DIV + ' ' + num(eta / 100) + ' = ' + num(Pin, 2) + ' kW.']);
  });

  // ---------- the electrical curriculum, Modules 2 to 4: DC networks, electromagnetism, AC ----------
  // Worked as Module 1 is: one action a line, the numbers written in again. A triangle only where
  // each corner holds one value (V = IR, Φ = BA, MMF = NI, τ = RC, τ = L ÷ R, f = 1 ÷ T); a rule in
  // one line where a corner would hold a product or a power (H = NI ÷ l, e = N × ΔΦ ÷ Δt, e = Blv,
  // ½LI², ½CV², φ = 360° × Δt ÷ T). The simplest route each time: the divider rules rather than the
  // current first, and units that read straight off (mWb ÷ ms gives volts, kΩ × µF gives ms, mH × A²
  // gives mJ). Supplies are DC or single-phase only (12, 24, 48, 110, 230 V), as in Module 1.
  var DELTA = 'Δ', FLUX = 'Φ';
  function sumOf(list) { return list.reduce(function (s, x) { return s + x; }, 0); }
  function plus(list) { return list.map(function (x) { return num(x); }).join(' + '); }
  // "R_1 = 10 Ω, R_2 = 22 Ω and R_3 = 47 Ω"
  function named(rs, unit) { return andList(rs.map(function (r, i) { return 'R_' + (i + 1) + ' = ' + num(r) + unit; })); }

  // Module 2: DC networks.
  skill('ee-net', 'ee-divider', 'Voltage and current dividers', { calc: true, hint: formula('Voltage divider: V_1 = V ' + TIMES + ' R_1 ' + DIV + ' R_T.  Current divider for two branches: I_1 = I ' + TIMES + ' R_2 ' + DIV + ' (R_1 + R_2)') }, function (L, R) {
    var E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2, 10];
    // The voltage across some of the series resistors (idx), by the divider rule.
    function vdiv(V, rs, idx, unit, dp, lead) {
      var RT = sumOf(rs), part = sumOf(idx.map(function (i) { return rs[i]; })), Vx = V * part / RT;
      var who = idx.length === 1 ? 'R_' + (idx[0] + 1) : 'R_' + (idx[0] + 1) + ' and R_' + (idx[1] + 1) + ' together';
      var lines = ['In series the resistances add: R_T = ' + plus(rs) + ' = ' + num(RT) + unit + '.'];
      if (idx.length > 1) lines.push('Treat the two as one: ' + plus(idx.map(function (i) { return rs[i]; })) + ' = ' + num(part) + unit + '.');
      if (idx.length === 1) {
        var s = idx[0] + 1;
        lines.push('Use the voltage divider rule: V_' + s + ' = V ' + TIMES + ' R_' + s + ' ' + DIV + ' R_T.');
        lines.push('Put in the numbers: V_' + s + ' = ' + V + ' ' + TIMES + ' ' + num(part) + ' ' + DIV + ' ' + num(RT) + '.');
        lines.push('V_' + s + ' = ' + num(Vx, dp) + ' V.');
      } else {
        lines.push('Use the voltage divider rule, with the pair as one resistor: their share is ' + V + ' ' + TIMES + ' ' + num(part) + ' ' + DIV + ' ' + num(RT) + '.');
        lines.push('The voltage across ' + who + ' is ' + num(Vx, dp) + ' V.');
      }
      return number(lead + ' Find the voltage across ' + who + '.' + (dp == null ? '' : dpNote(dp)), Vx, { dp: dp, unit: 'V', v: 'V', g: { V: V, rs: rs, idx: idx } }, lines);
    }
    // The current in branch i of two, by the current divider rule (the other branch on top).
    function idiv(I, rs, i, unit, cu, dp, lead, pre) {
      var o = 1 - i, Ii = I * rs[o] / (rs[0] + rs[1]);
      var lines = (pre || []).concat([
        'Use the current divider rule: I_' + (i + 1) + ' = I ' + TIMES + ' R_' + (o + 1) + ' ' + DIV + ' (R_1 + R_2). The other branch goes on top.',
        'Add the two branches: R_1 + R_2 = ' + num(rs[0]) + ' + ' + num(rs[1]) + ' = ' + num(rs[0] + rs[1]) + unit + '.',
        'Put in the numbers: I_' + (i + 1) + ' = ' + num(I) + ' ' + TIMES + ' ' + num(rs[o]) + ' ' + DIV + ' ' + num(rs[0] + rs[1]) + '.',
        'I_' + (i + 1) + ' = ' + num(Ii, dp) + ' ' + cu + '.']);
      return number(lead + ' Find the current in R_' + (i + 1) + '.' + (dp == null ? '' : dpNote(dp)), Ii, { dp: dp, unit: cu, v: 'I', g: { I: I, rs: rs.map(function (r) { return r; }), i: i } }, lines);
    }
    var V, rs, n, a, b, k, I;
    if (L === 1) {
      k = R.pick([1, 2, 5, 10, 100]);
      if (R.bool()) {
        V = R.pick([12, 24, 48]);
        n = R.pick([2, 3, 4, 6, 12].concat(V > 12 ? [8] : []));
        a = R.int(1, n - 1); rs = [a * k, (n - a) * k];
        return vdiv(V, rs, [R.int(0, 1)], ' ' + OHM, null, named(rs, ' ' + OHM) + ' are in series across a ' + V + ' V supply.');
      }
      do { a = R.int(1, 6); b = R.int(1, 6); } while (a === b);
      I = (a + b) * R.pick([0.5, 1, 2]); rs = [a * k, b * k];
      return idiv(I, rs, R.int(0, 1), ' ' + OHM, 'A', null, named(rs, ' ' + OHM) + ' are in parallel. Together they carry ' + num(I) + ' A.');
    }
    if (L === 2) {
      if (R.bool()) {
        V = R.pick([12, 24, 48, 110, 230]);
        rs = [R.int(10, 99), R.int(10, 99), R.int(10, 99)];
        return vdiv(V, rs, [R.int(0, 2)], ' ' + OHM, 2, named(rs, ' ' + OHM) + ' are in series across a ' + V + ' V supply.');
      }
      if (R.bool()) {
        I = R.int(2, 40) / 2; rs = [R.int(2, 60), R.int(2, 60)];
        while (rs[1] === rs[0]) rs[1] = R.int(2, 60);
        return idiv(I, rs, R.int(0, 1), ' ' + OHM, 'A', 2, named(rs, ' ' + OHM) + ' are in parallel. Together they carry ' + num(I) + ' A.');
      }
      I = R.int(2, 40) * 5; rs = [R.pick(E12), R.pick(E12)];
      while (rs[1] === rs[0]) rs[1] = R.pick(E12);
      return idiv(I, rs, R.int(0, 1), ' k' + OHM, 'mA', 2, named(rs, ' k' + OHM) + ' are in parallel. Together they carry ' + I + ' mA.');
    }
    var w = R.pick(['find', 'pair', 'mixed']);
    if (w === 'find') {
      V = R.pick([12, 24, 48]); var R1 = R.pick([1, 2.2, 4.7, 10, 22, 47]), V2 = R.int(1, V - 1), V1 = V - V2, R2 = R1 * V2 / V1;
      return number('A sensor circuit has R_1 = ' + num(R1) + ' k' + OHM + ' in series with R_2 across a ' + V + ' V supply. What value of R_2 gives ' + V2 + ' V across R_2?' + dpNote(2), R2, { dp: 2, unit: 'k' + OHM, v: 'R', g: { V: V, R1: R1, V2: V2 } },
        ['Find the volts left for R_1: V_1 = ' + V + ' ' + MINUS + ' ' + V2 + ' = ' + V1 + ' V.',
          'In series the volts share in the same ratio as the resistors: R_2 ' + DIV + ' R_1 = V_2 ' + DIV + ' V_1.',
          'So R_2 = R_1 ' + TIMES + ' V_2 ' + DIV + ' V_1 = ' + num(R1) + ' ' + TIMES + ' ' + V2 + ' ' + DIV + ' ' + V1 + '.',
          'R_2 = ' + num(R2, 2) + ' k' + OHM + '.']);
    }
    if (w === 'pair') {
      V = R.pick([12, 24, 48, 110, 230]); rs = [R.pick(E12) * 10, R.pick(E12) * 10, R.pick(E12) * 10];
      var j = R.int(0, 2), pairIdx = [0, 1, 2].filter(function (x) { return x !== j; });
      return vdiv(V, rs, pairIdx, ' ' + OHM, 2, named(rs, ' ' + OHM) + ' are in series across a ' + V + ' V supply.');
    }
    // Branches in Ω and kΩ: both in ohms first.
    var ro = R.pick([100, 150, 220, 330, 470, 680]), rk = R.pick([1, 1.5, 2.2, 3.3, 4.7]);
    I = R.int(4, 60) * 5;
    var first = R.bool();
    rs = first ? [ro, rk * 1000] : [rk * 1000, ro];
    var said = first ? 'R_1 = ' + ro + ' ' + OHM + ' and R_2 = ' + num(rk) + ' k' + OHM : 'R_1 = ' + num(rk) + ' k' + OHM + ' and R_2 = ' + ro + ' ' + OHM;
    return idiv(I, rs, R.int(0, 1), ' ' + OHM, 'mA', 2, said + ' are in parallel. Together they carry ' + I + ' mA.',
      ['Put both in ohms. Going down a rung, multiply by 1000: ' + num(rk) + ' k' + OHM + ' = ' + num(rk * 1000) + ' ' + OHM + '.']);
  });
  skill('ee-net', 'ee-kirchhoff', 'Kirchhoff\'s two laws', { calc: true, hint: rule('Current law: the currents into a junction add up to the currents out of it. Voltage law: round a loop, the drops add up to the supply.') }, function (L, R) {
    // A junction with one current unknown: it is I, on the side `side` ('in' or 'out').
    function junction(ins, outs, side, cu, pre) {
      var known = side === 'in' ? ins : outs, other = side === 'in' ? outs : ins;
      var sIn = side === 'in' ? 'in' : 'out', sOther = side === 'in' ? 'out' : 'in';
      var tO = round(sumOf(other), 3), tK = round(sumOf(known), 3), x = round(tO - tK, 3);
      var desc = function (list, unknown, dir) {
        var items = list.map(function (c) { return num(c) + ' ' + cu; }).concat(unknown ? ['I'] : []);
        return (items.length === 1 ? (unknown ? 'A current I flows ' : 'A current of ' + items[0] + ' flows ') : 'Currents of ' + andList(items) + ' flow ') + dir;
      };
      var q = desc(ins, side === 'in', 'into a junction') + '. ' + desc(outs, side === 'out', 'out of it') + '. Find I' + (cu === 'mA' ? ', in mA.' : '.');
      var lines = (pre || []).concat(['What flows in flows out: the currents in add up to the currents out.']);
      lines.push(other.length === 1 ? 'The current ' + sOther + ' is ' + num(tO) + ' ' + cu + '.' : 'Add the currents ' + sOther + ': ' + plus(other) + ' = ' + num(tO) + ' ' + cu + '.');
      if (known.length === 0) lines.push('Only I flows ' + sIn + ', so I = ' + num(x) + ' ' + cu + '.');
      else {
        lines.push(known.length === 1 ? 'The known current ' + sIn + ' is ' + num(tK) + ' ' + cu + '.' : 'Add the known currents ' + sIn + ': ' + plus(known) + ' = ' + num(tK) + ' ' + cu + '.');
        lines.push('I makes up the difference: I = ' + num(tO) + ' ' + MINUS + ' ' + num(tK) + ' = ' + num(x) + ' ' + cu + '.');
      }
      return { q: q, lines: lines, x: x };
    }
    // Currents for a junction: the unknown side gets 0 to 2 known currents, less than the other side's total.
    function currents(step, lo, hi) {
      var side = R.bool() ? 'in' : 'out', nO, nK, other, known;
      do {
        nO = R.int(1, 3); nK = R.int(nO === 1 ? 1 : 0, 2);
        other = []; known = [];
        for (var i = 0; i < nO; i++) other.push(R.int(lo, hi) * step);
        for (var j = 0; j < nK; j++) known.push(R.int(lo, hi) * step);
      } while (round(sumOf(other) - sumOf(known), 3) <= 0);
      other = other.map(function (c) { return round(c, 3); }); known = known.map(function (c) { return round(c, 3); });
      return side === 'in' ? { ins: known, outs: other, side: side } : { ins: other, outs: known, side: side };
    }
    // A loop: the supply less the drops it knows (some as I × R).
    function loop(V, drops, I, rs, lead, dp) {
      var lines = [], all = [];
      rs.forEach(function (r) {
        var d = round(I * r, 4);
        lines.push('Cover V in the triangle. I and R sit side by side, so multiply: the drop across the ' + num(r) + ' ' + OHM + ' resistor is ' + num(I) + ' ' + TIMES + ' ' + num(r) + ' = ' + num(d) + ' V.');
        all.push(d);
      });
      all = all.concat(drops);
      var t = round(sumOf(all), 4), x = V - t;
      lines.push('Round the loop the drops add up to the supply.');
      lines.push(all.length === 1 ? 'The drop you know is ' + num(t) + ' V.' : 'Add the drops you know: ' + plus(all) + ' = ' + num(t) + ' V.');
      lines.push('Take them from the supply: ' + V + ' ' + MINUS + ' ' + num(t) + ' = ' + num(x, dp) + ' V.');
      return number(lead, x, { dp: dp, unit: 'V', v: 'KVL', g: { V: V, drops: drops, I: I, rs: rs } }, lines);
    }
    var c, j, V, drops, n, I;
    if (L === 1) {
      if (R.bool()) {
        c = currents(1, 1, 15); j = junction(c.ins, c.outs, c.side, 'A');
        return number(j.q, j.x, { unit: 'A', v: 'KCL', g: { ins: c.ins, outs: c.outs } }, j.lines);
      }
      V = R.pick([12, 24, 48, 110, 230]); n = R.int(2, 3);
      do { drops = []; for (var i = 0; i < n - 1; i++) drops.push(R.int(1, Math.floor(V * 0.6))); } while (sumOf(drops) >= V);
      return loop(V, drops, 0, [], 'A ' + V + ' V supply feeds ' + (n === 2 ? 'two loads' : 'three loads') + ' in series. ' + (n === 2 ? 'One of them drops ' + drops[0] + ' V' : 'Two of them drop ' + drops[0] + ' V and ' + drops[1] + ' V') + '. What voltage is across the other one?', null);
    }
    if (L === 2) {
      if (R.bool()) {
        c = currents(0.1, 5, 60); j = junction(c.ins, c.outs, c.side, 'A');
        return number(j.q, j.x, { unit: 'A', v: 'KCL', g: { ins: c.ins, outs: c.outs } }, j.lines);
      }
      var r1, d2;
      do { V = R.pick([12, 24, 48]); I = R.int(1, 8) / 4; r1 = R.int(2, 30); d2 = R.int(1, V - 1); } while (I * r1 + d2 >= V - 0.5);
      return loop(V, [d2], I, [r1], 'A ' + V + ' V supply drives ' + num(I) + ' A through three resistors in series. R_1 is ' + r1 + ' ' + OHM + ' and R_2 drops ' + d2 + ' V. What voltage is across R_3?', 2);
    }
    var w = R.pick(['cable', 'mA', 'contact']);
    if (w === 'cable') {
      var kit = R.pick([[230, 'heater', [10, 13, 16, 20]], [230, 'cooker', [20, 25, 32]], [110, 'site tool', [8, 12, 16]], [24, 'DC motor', [5, 8, 10, 15]]]);
      V = kit[0]; var Ic = R.pick(kit[2]), rc = R.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]);
      var dc = round(Ic * rc, 4), tot = round(2 * dc, 4), Vl = V - tot;
      return number('A ' + V + ' V supply feeds a ' + kit[1] + ' through a cable. The ' + kit[1] + ' draws ' + Ic + ' A. Each of the two cores, out and back, has ' + num(rc) + ' ' + OHM + '. What voltage reaches the ' + kit[1] + '?' + dpNote(2), Vl,
        { dp: 2, unit: 'V', v: 'KVL', g: { V: V, drops: [], I: Ic, rs: [rc, rc] } },
        ['Cover V in the triangle. I and R sit side by side, so multiply: each core drops ' + Ic + ' ' + TIMES + ' ' + num(rc) + ' = ' + num(dc) + ' V.',
          'The current goes out on one core and back on the other, so there are two drops: 2 ' + TIMES + ' ' + num(dc) + ' = ' + num(tot) + ' V.',
          'Round the loop the drops add up to the supply, so the ' + kit[1] + ' gets the rest: ' + V + ' ' + MINUS + ' ' + num(tot) + ' = ' + num(Vl, 2) + ' V.']);
    }
    if (w === 'mA') {
      var inA, outs;
      do {
        inA = R.int(10, 60) / 10; outs = [R.int(1, 20) * 50 / 1000, R.int(2, 30) / 10];
      } while (round(inA - sumOf(outs), 3) <= 0.05);
      var mA = function (x) { return round(x * 1000, 3); };
      var inm = mA(inA), om = outs.map(mA), xm = round(inm - sumOf(om), 3);
      return number('A ' + R.pick([12, 24, 48]) + ' V DC panel takes ' + num(inA) + ' A. Three circuits leave it: ' + num(om[0]) + ' mA, ' + num(outs[1]) + ' A and one more. Find the current in the last circuit, in mA.', xm,
        { unit: 'mA', v: 'KCL', g: { ins: [inA], outs: outs, k: 1000 } },
        ['Put every current in mA. Going down a rung, multiply by 1000: ' + num(inA) + ' A = ' + num(inm) + ' mA and ' + num(outs[1]) + ' A = ' + num(om[1]) + ' mA.',
          'What flows in flows out: the currents in add up to the currents out.',
          'Add the known currents out: ' + plus(om) + ' = ' + num(sumOf(om)) + ' mA.',
          'The last circuit makes up the difference: ' + num(inm) + ' ' + MINUS + ' ' + num(sumOf(om)) + ' = ' + num(xm) + ' mA.']);
    }
    V = R.pick([12, 24, 48]);
    var Vc = round(V * R.int(80, 97) / 100, 1), Ik = R.pick([0.1, 0.15, 0.2, 0.25, 0.4, 0.5]), dk = round(V - Vc, 1), Rk = dk / Ik;
    return number('A ' + V + ' V DC supply feeds a relay coil through a switch contact. With the switch closed, the coil has ' + num(Vc) + ' V across it and draws ' + num(Ik) + ' A. Find the resistance of the contact.' + dpNote(2), Rk,
      { dp: 2, unit: OHM, v: 'Rc', g: { V: V, Vc: Vc, I: Ik } },
      ['Round the loop the drops add up to the supply, so the contact drops the rest: ' + V + ' ' + MINUS + ' ' + num(Vc) + ' = ' + num(dk) + ' V.',
        'A good closed contact drops almost nothing, so this one is worn or dirty.',
        'Cover R in the triangle. V sits over I, so divide: R = ' + num(dk) + ' ' + DIV + ' ' + num(Ik) + '.',
        'R = ' + num(Rk, 2) + ' ' + OHM + '.']);
  });
  skill('ee-net', 'ee-fault', 'Meter readings with a fault', { calc: true, hint: rule('An open circuit: no current flows, the good resistors drop 0 V and the gap takes the whole supply. A short: 0 V across it, and the rest share the supply. A joint\'s volt drop is V = IR.') }, function (L, R) {
    function series(n, V) {
      var lo = V <= 48 ? 2 : 20, hi = V <= 48 ? 60 : 200, rs = [];
      for (var i = 0; i < n; i++) rs.push(R.int(lo, hi));
      return rs;
    }
    var V, rs, n, at, across, meter, fault, lead, g;
    var openLine = 'An open circuit breaks the loop, so no current flows.';
    if (L <= 2) {
      V = R.pick([12, 24, 48, 110, 230]);
      if (L === 1) {
        n = R.int(2, 3); rs = series(n, V); at = R.int(0, n - 1);
        var c1 = R.pick(n === 2 ? ['open-at', 'open-other', 'open-A', 'short-at', 'short-other'] : ['open-at', 'open-other', 'open-A', 'short-at']);
        fault = c1.split('-')[0]; meter = c1 === 'open-A' ? 'A' : 'V';
        across = c1 === 'open-other' || c1 === 'short-other' ? (at + R.int(1, n - 1)) % n : at;
      } else {
        n = R.int(3, 4); rs = series(n, V); at = R.int(0, n - 1); fault = 'short';
        meter = R.bool() ? 'A' : 'V'; across = (at + R.int(1, n - 1)) % n;
      }
      g = { V: V, rs: rs, fault: fault, at: at, meter: meter, across: across };
      lead = named(rs, ' ' + OHM) + ' are in series across a ' + V + ' V supply. R_' + (at + 1) + ' has gone ' + (fault === 'open' ? 'open circuit' : 'short circuit') + '. ';
      var what = meter === 'A' ? 'What does an ammeter in series with them read?' : 'What does a voltmeter across R_' + (across + 1) + ' read?';
      var q = lead + what, lines;
      if (fault === 'open') {
        if (meter === 'A') return number(q, 0, { unit: 'A', v: 'meter', g: g }, [openLine, 'The ammeter reads 0 A.']);
        if (across === at) return number(q, V, { unit: 'V', v: 'meter', g: g },
          [openLine, 'With no current, each good resistor drops nothing: 0 A times any resistance is 0 V.', 'Round the loop the drops still add up to the supply, so the gap takes all of it.', 'The voltmeter across R_' + (at + 1) + ' reads ' + V + ' V.']);
        return number(q, 0, { unit: 'V', v: 'meter', g: g },
          [openLine, 'Cover V in the triangle. I and R sit side by side, so multiply: V = 0 ' + TIMES + ' ' + rs[across] + ' = 0 V.', 'The voltmeter across R_' + (across + 1) + ' reads 0 V.']);
      }
      if (across === at && meter === 'V') return number(q, 0, { unit: 'V', v: 'meter', g: g },
        ['A short circuit has almost no resistance, so it drops almost nothing: any current times 0 ' + OHM + ' is 0 V.', 'The voltmeter across R_' + (at + 1) + ' reads 0 V.']);
      var live = rs.filter(function (r, i) { return i !== at; }), RT = sumOf(live), shortLine = 'The short takes R_' + (at + 1) + ' out of the circuit.';
      if (live.length === 1) return number(q, V, { unit: 'V', v: 'meter', g: g },
        [shortLine, 'R_' + (across + 1) + ' is the only resistance left, so it takes the whole supply.', 'The voltmeter across R_' + (across + 1) + ' reads ' + V + ' V.']);
      lines = [shortLine, 'Add what is left: R_T = ' + plus(live) + ' = ' + RT + ' ' + OHM + '.'];
      if (meter === 'A') return number(q + dpNote(2), V / RT, { dp: 2, unit: 'A', v: 'meter', g: g },
        lines.concat(['Cover I in the triangle. V sits over R, so divide: I = ' + V + ' ' + DIV + ' ' + RT + '.', 'The ammeter reads ' + num(V / RT, 2) + ' A.']));
      return number(q + dpNote(2), V * rs[across] / RT, { dp: 2, unit: 'V', v: 'meter', g: g },
        lines.concat(['Use the voltage divider rule: V = ' + V + ' ' + TIMES + ' ' + rs[across] + ' ' + DIV + ' ' + RT + '.', 'The voltmeter across R_' + (across + 1) + ' reads ' + num(V * rs[across] / RT, 2) + ' V.']));
    }
    // Hard: a high-resistance joint.
    var w = R.pick(['drop', 'heat', 'R', 'load']), I, Rj, kit;
    if (w === 'drop' || w === 'heat') {
      kit = R.pick([[230, 'circuit', [10, 13, 16, 20, 25, 32]], [110, 'site circuit', [8, 10, 12, 16]], [24, 'DC circuit', [4, 5, 8, 10, 15]]]);
      I = R.pick(kit[2]); Rj = R.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]);
      var said = 'A ' + kit[0] + ' V ' + kit[1] + ' carries ' + I + ' A. A terminal has worked loose and now has a resistance of ' + num(Rj) + ' ' + OHM + '.';
      if (w === 'drop') return number(said + ' What voltage drops across the joint?', I * Rj, { dp: places(I * Rj, 3), unit: 'V', v: 'drop', g: { I: I, Rj: Rj } },
        ['Cover V in the triangle. I and R sit side by side, so multiply: V = I ' + TIMES + ' R.', 'V = ' + I + ' ' + TIMES + ' ' + num(Rj) + ' = ' + num(I * Rj) + ' V.']);
      return number(said + ' How much power heats the joint?', I * I * Rj, { dp: places(I * I * Rj, 2), unit: 'W', v: 'heat', g: { I: I, Rj: Rj } },
        ['Use the rule P = I²R: square the current, then multiply by the resistance.', 'Square the current: ' + I + '² = ' + (I * I) + '.', 'Multiply by the resistance: ' + (I * I) + ' ' + TIMES + ' ' + num(Rj) + ' = ' + num(I * I * Rj) + ' W.']);
    }
    if (w === 'R') {
      I = R.int(4, 32); var Vd = R.int(2, 30) / 10, Rr = Vd / I;
      return number('A voltmeter across a joint reads ' + num(Vd) + ' V while ' + I + ' A flows through it. Find the joint\'s resistance, in m' + OHM + '.' + dpNote(1), Rr * 1000, { dp: 1, unit: 'm' + OHM, v: 'R', g: { Vd: Vd, I: I } },
        ['Cover R in the triangle. V sits over I, so divide: R = ' + num(Vd) + ' ' + DIV + ' ' + I + ' = ' + num(Rr, 6) + ' ' + OHM + '.',
          'Turn ' + OHM + ' into m' + OHM + '. Going down a rung, multiply by 1000: ' + num(Rr, 6) + ' ' + TIMES + ' 1000 = ' + num(Rr * 1000, 1) + ' m' + OHM + '.']);
    }
    V = R.pick([12, 24, 48]); var RL = R.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]); Rj = R.pick([0.5, 1, 1.5, 2, 2.5, 3]);
    var load = R.pick(['solenoid valve', 'relay coil', 'lamp', 'heater']), RTj = RL + Rj, VL = V * RL / RTj;
    return number('A ' + V + ' V DC supply feeds ' + an(RL) + ' ' + OHM + ' ' + load + '. A corroded joint in the feed has ' + num(Rj) + ' ' + OHM + '. What voltage reaches the ' + load + '?' + dpNote(2), VL,
      { dp: 2, unit: 'V', v: 'load', g: { V: V, RL: RL, Rj: Rj } },
      ['The joint is in series with the ' + load + ': R_T = ' + RL + ' + ' + num(Rj) + ' = ' + num(RTj) + ' ' + OHM + '.',
        'Use the voltage divider rule: V = ' + V + ' ' + TIMES + ' ' + RL + ' ' + DIV + ' ' + num(RTj) + '.',
        'The ' + load + ' gets ' + num(VL, 2) + ' V.']);
  });

  // Module 3: electromagnetism and passive components.
  skill('ee-em', 'ee-mmf', 'Magnetomotive force and field strength', { calc: true, hint: formula('MMF = NI, in ampere-turns (the triangle: MMF on top, N and I side by side).  H = NI ' + DIV + ' l, with l in metres') }, function (L, R) {
    var N, I, F, l, H, coverF = 'Cover MMF in the triangle. N and I sit side by side, so multiply: MMF = N ' + TIMES + ' I.';
    var hRule = 'Use the rule H = NI ' + DIV + ' l: multiply the turns by the current, then divide by the length in metres.';
    if (L === 1) {
      N = R.pick([50, 100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200]); I = R.int(1, 12) / 2; F = N * I;
      var w1 = R.pick(['F', 'I', 'N']);
      if (w1 === 'F') return number('A coil of ' + N + ' turns carries ' + num(I) + ' A. Find its magnetomotive force.', F, { unit: 'At', v: 'F', g: { N: N, I: I } },
        [coverF, 'MMF = ' + N + ' ' + TIMES + ' ' + num(I) + '.', 'MMF = ' + num(F) + ' At.']);
      if (w1 === 'I') return number('A coil of ' + N + ' turns must give a magnetomotive force of ' + num(F) + ' At. What current must it carry?', I, { unit: 'A', v: 'I', g: { F: F, N: N } },
        ['Cover I in the triangle. MMF sits over N, so divide: I = MMF ' + DIV + ' N.', 'I = ' + num(F) + ' ' + DIV + ' ' + N + '.', 'I = ' + num(I) + ' A.']);
      return number('A coil carrying ' + num(I) + ' A gives a magnetomotive force of ' + num(F) + ' At. How many turns has it?', N, { unit: 'turns', v: 'N', g: { F: F, I: I } },
        ['Cover N in the triangle. MMF sits over I, so divide: N = MMF ' + DIV + ' I.', 'N = ' + num(F) + ' ' + DIV + ' ' + num(I) + '.', 'N = ' + N + ' turns.']);
    }
    if (L === 2) {
      var w2 = R.pick(['H-cm', 'H-mm', 'F-mA']);
      if (w2 === 'F-mA') {
        N = R.int(4, 60) * 50; var ma = R.pick([10, 20, 25, 40, 50, 60, 75, 80, 100, 120, 150, 200]); F = N * ma / 1000;
        return number('A relay coil of ' + N + ' turns carries ' + ma + ' mA. Find its magnetomotive force.', F, { unit: 'At', v: 'F', g: { N: N, I: ma / 1000 } },
          ['Turn mA into A. Going up a rung, divide by 1000: ' + ma + ' ' + DIV + ' 1000 = ' + num(ma / 1000) + ' A.', coverF, 'MMF = ' + N + ' ' + TIMES + ' ' + num(ma / 1000) + ' = ' + num(F) + ' At.']);
      }
      var cm = w2 === 'H-cm', len, lm;
      do { N = R.int(2, 40) * 25; I = R.int(1, 20) / 4; len = cm ? R.int(5, 60) : R.int(5, 50) * 10; lm = cm ? len / 100 : len / 1000; H = N * I / lm; } while (H < 100 || H > 20000);
      return number('A coil of ' + N + ' turns carries ' + num(I) + ' A. Its magnetic path is ' + len + (cm ? ' cm' : ' mm') + ' long. Find the field strength H.' + dpNote(1), H, { dp: 1, unit: 'A/m', v: 'H', g: { N: N, I: I, l: lm } },
        ['Turn ' + (cm ? 'cm' : 'mm') + ' into m: ' + len + ' ' + DIV + ' ' + (cm ? '100' : '1000') + ' = ' + num(lm) + ' m.', hRule, 'Multiply the turns by the current: ' + N + ' ' + TIMES + ' ' + num(I) + ' = ' + num(N * I) + ' At.',
          'Divide by the length: ' + num(N * I) + ' ' + DIV + ' ' + num(lm) + ' = ' + num(H, 1) + ' A/m.']);
    }
    var w3 = R.pick(['I-H', 'N-H']), lc;
    // H, the current and the turns all come out as whole or tidy numbers: N, I and l picked, H worked from them.
    do {
      N = R.int(4, 80) * 25; I = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.75, 1, 1.5, 2, 2.5, 4, 5]); lc = R.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
      l = lc / 100; H = round(N * I / l, 6);
    } while (Math.abs(H - Math.round(H)) > 1e-9 || H < 200 || H > 20000);
    F = round(H * l, 6);
    var need = 'H is the MMF for each metre of path, so the path needs MMF = H ' + TIMES + ' l = ' + H + ' ' + TIMES + ' ' + num(l) + ' = ' + num(F) + ' At.';
    var cmLine = 'Turn cm into m: ' + lc + ' ' + DIV + ' 100 = ' + num(l) + ' m.';
    if (w3 === 'I-H') return number('A coil of ' + N + ' turns must set up a field strength of ' + H + ' A/m along a path ' + lc + ' cm long. What current must it carry?', I, { unit: 'A', v: 'I-H', g: { H: H, l: l, N: N } },
      [cmLine, need, 'Cover I in the MMF triangle. MMF sits over N, so divide: I = ' + num(F) + ' ' + DIV + ' ' + N + ' = ' + num(I) + ' A.']);
    return number('A coil carrying ' + num(I) + ' A must set up a field strength of ' + H + ' A/m along a path ' + lc + ' cm long. How many turns does it need?', N, { unit: 'turns', v: 'N-H', g: { H: H, l: l, I: I } },
      [cmLine, need, 'Cover N in the MMF triangle. MMF sits over I, so divide: N = ' + num(F) + ' ' + DIV + ' ' + num(I) + ' = ' + N + ' turns.']);
  });
  skill('ee-em', 'ee-induced', 'Induced EMF', { calc: true, hint: formula('Average EMF: e = N ' + TIMES + ' ' + DELTA + FLUX + ' ' + DIV + ' ' + DELTA + 't, with ' + FLUX + ' in Wb and t in s (mWb ' + DIV + ' ms gives volts too).  A moving conductor: e = Blv') }, function (L, R) {
    var N, dP, dt, B, l, v, e;
    var nRule = 'Use the rule e = N ' + TIMES + ' ' + DELTA + FLUX + ' ' + DIV + ' ' + DELTA + 't: the turns times the change in flux, divided by the time it takes.';
    var bRule = 'Use the rule e = Blv: the flux density times the length in the field times the speed.';
    if (L === 1) {
      if (R.bool()) {
        N = R.pick([50, 100, 200, 250, 400, 500, 1000]); dP = R.pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.1, 0.2]); dt = R.pick([0.1, 0.2, 0.25, 0.5, 1, 2]); e = N * dP / dt;
        return number('The flux through a coil of ' + N + ' turns changes by ' + num(dP) + ' Wb in ' + num(dt) + ' s. Find the average EMF induced.', e, { unit: 'V', v: 'e', g: { N: N, dPhi: dP, dt: dt } },
          [nRule, 'Multiply the turns by the change in flux: ' + N + ' ' + TIMES + ' ' + num(dP) + ' = ' + num(N * dP) + '.', 'Divide by the time: ' + num(N * dP) + ' ' + DIV + ' ' + num(dt) + ' = ' + num(e) + ' V.']);
      }
      B = R.int(2, 12) / 10; l = R.pick([0.1, 0.2, 0.25, 0.5, 1]); v = R.pick([2, 4, 5, 10, 20]); e = B * l * v;
      return number('A conductor ' + num(l) + ' m long moves at ' + v + ' m/s at right angles through a field of ' + num(B) + ' T. Find the EMF induced in it.', e, { unit: 'V', v: 'Blv', g: { B: B, l: l, v: v } },
        [bRule, 'e = ' + num(B) + ' ' + TIMES + ' ' + num(l) + ' ' + TIMES + ' ' + v + ' = ' + num(e) + ' V.']);
    }
    if (L === 2) {
      if (R.bool()) {
        N = R.int(2, 40) * 25; var p1 = R.int(0, 12), p2;
        do { p2 = R.int(0, 12); } while (p2 === p1);
        var ms = R.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), d = Math.abs(p2 - p1); e = N * d / ms;
        var change = p2 === 0 ? 'collapses from ' + p1 + ' mWb to zero' : p1 === 0 ? 'builds up from zero to ' + p2 + ' mWb' : (p2 > p1 ? 'rises' : 'falls') + ' from ' + p1 + ' mWb to ' + p2 + ' mWb';
        return number('The flux through a coil of ' + N + ' turns ' + change + ' in ' + ms + ' ms. Find the size of the average EMF induced.' + dpNote(2), e, { dp: 2, unit: 'V', v: 'e', g: { N: N, dPhi: d / 1000, dt: ms / 1000 } },
          ['Find the change in flux: ' + DELTA + FLUX + ' = ' + Math.max(p1, p2) + ' ' + MINUS + ' ' + Math.min(p1, p2) + ' = ' + d + ' mWb.', nRule + ' Keep mWb and ms: mWb ' + DIV + ' ms gives volts.',
            'Multiply the turns by the change in flux: ' + N + ' ' + TIMES + ' ' + d + ' = ' + (N * d) + '.', 'Divide by the time: ' + (N * d) + ' ' + DIV + ' ' + ms + ' = ' + num(e, 2) + ' V.']);
      }
      B = R.int(2, 20) / 20; var mm = R.int(5, 60) * 10; v = R.int(2, 30); l = mm / 1000; e = B * l * v;
      return number('A conductor moves at ' + v + ' m/s at right angles through a field of ' + num(B) + ' T. ' + mm + ' mm of it lies in the field. Find the EMF induced.' + dpNote(3), e, { dp: 3, unit: 'V', v: 'Blv', g: { B: B, l: l, v: v } },
        ['Turn mm into m. Going up a rung, divide by 1000: ' + mm + ' ' + DIV + ' 1000 = ' + num(l) + ' m.', bRule, 'e = ' + num(B) + ' ' + TIMES + ' ' + num(l) + ' ' + TIMES + ' ' + v + ' = ' + num(e, 3) + ' V.']);
    }
    var w = R.pick(['BA', 'dt', 'v']);
    if (w === 'BA') {
      N = R.int(2, 40) * 25; var cm2 = R.pick([4, 5, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50]), A = cm2 / 10000, B1 = R.int(2, 16) / 10; var tms = R.pick([5, 10, 20, 25, 40, 50, 100]);
      var dPhi = B1 * A, mWb = dPhi * 1000; e = N * mWb / tms;
      return number('A coil of ' + N + ' turns, each of ' + cm2 + ' cm², sits in a field of ' + num(B1) + ' T. The field falls to zero in ' + tms + ' ms. Find the size of the average EMF induced.' + dpNote(2), e, { dp: 2, unit: 'V', v: 'BA', g: { N: N, B1: B1, B2: 0, A: A, dt: tms / 1000 } },
        ['Turn cm² into m². cm² ' + DIV + ' 10 000 gives m²: ' + cm2 + ' ' + DIV + ' 10 000 = ' + num(A) + ' m².',
          'Cover ' + FLUX + ' in the triangle. B and A sit side by side, so multiply: ' + DELTA + FLUX + ' = ' + num(B1) + ' ' + TIMES + ' ' + num(A) + ' = ' + num(dPhi) + ' Wb, which is ' + num(mWb) + ' mWb.',
          nRule + ' Keep mWb and ms: mWb ' + DIV + ' ms gives volts.', 'Multiply the turns by the change in flux: ' + N + ' ' + TIMES + ' ' + num(mWb) + ' = ' + num(N * mWb) + '.',
          'Divide by the time: ' + num(N * mWb) + ' ' + DIV + ' ' + tms + ' = ' + num(e, 2) + ' V.']);
    }
    if (w === 'dt') {
      N = R.int(2, 40) * 25; var f = R.int(1, 20) / 2; e = R.pick([12, 24, 48, 50, 60, 100, 110, 150, 200, 230, 300]); dt = N * f / e;
      return number('The flux through a coil of ' + N + ' turns is ' + num(f) + ' mWb. How quickly must it collapse to zero to induce an average of ' + e + ' V? Give the time in ms.' + dpNote(2), dt, { dp: 2, unit: 'ms', v: 'dt', g: { N: N, dPhi: f / 1000, e: e } },
        ['Turn the rule round: ' + DELTA + 't = N ' + TIMES + ' ' + DELTA + FLUX + ' ' + DIV + ' e.', 'Multiply the turns by the change in flux: ' + N + ' ' + TIMES + ' ' + num(f) + ' = ' + num(N * f) + '.',
          'Divide by the EMF: ' + num(N * f) + ' ' + DIV + ' ' + e + ' = ' + num(dt, 2) + ' ms. mWb ' + DIV + ' V gives ms.']);
    }
    B = R.int(2, 20) / 20; l = R.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]); e = R.int(1, 40) / 10; v = e / (B * l);
    return number('A conductor ' + num(l) + ' m long moves at right angles through a field of ' + num(B) + ' T. How fast must it move to induce ' + num(e) + ' V?' + dpNote(2), v, { dp: 2, unit: 'm/s', v: 'v', g: { e: e, B: B, l: l } },
      ['Turn the rule round: v = e ' + DIV + ' (B ' + TIMES + ' l).', 'Multiply B by l: ' + num(B) + ' ' + TIMES + ' ' + num(l) + ' = ' + num(B * l) + '.', 'Divide: ' + num(e) + ' ' + DIV + ' ' + num(B * l) + ' = ' + num(v, 2) + ' m/s.']);
  });
  // Energy in a coil: the problems ee-stored-coil (lesson 5, before capacitors) and ee-stored share.
  var lRule = 'Use the rule E = ½LI²: square the current, multiply by the inductance, then halve it.';
  function coilH(R) {
    var Lh = R.pick([0.1, 0.2, 0.4, 0.5, 1, 2, 5]), I = R.int(1, 10), E = 0.5 * Lh * I * I;
    return number('A ' + num(Lh) + ' H coil carries ' + I + ' A. How much energy is stored in its magnetic field?', E, { unit: 'J', v: 'EL', g: { L: Lh, I: I } },
      [lRule, 'Square the current: ' + I + '² = ' + (I * I) + '.', 'Multiply by the inductance: ' + (I * I) + ' ' + TIMES + ' ' + num(Lh) + ' = ' + num(I * I * Lh) + '.', 'Halve it: ' + num(I * I * Lh) + ' ' + DIV + ' 2 = ' + num(E) + ' J.']);
  }
  function coilMH(R) {
    var mH = R.pick([10, 20, 47, 50, 100, 150, 220, 470]), I = R.int(1, 20) / 2, E = 0.5 * mH * I * I;
    return number('A ' + mH + ' mH inductor carries ' + num(I) + ' A. How much energy is stored in it, in mJ?' + dpNote(2), E, { dp: 2, unit: 'mJ', v: 'EL', g: { L: mH / 1000, I: I } },
      [lRule + ' Keep L in mH: mH times amps squared gives mJ.', 'Square the current: ' + num(I) + '² = ' + num(I * I) + '.', 'Multiply by the inductance: ' + num(I * I) + ' ' + TIMES + ' ' + mH + ' = ' + num(I * I * mH) + '.', 'Halve it: ' + num(I * I * mH) + ' ' + DIV + ' 2 = ' + num(E, 2) + ' mJ.']);
  }
  function coilIL(R) {
    var mh = R.pick([20, 50, 100, 150, 200, 250, 400, 500]), mJ = R.int(2, 80) * 5, x = 2 * mJ / mh, I = Math.sqrt(x);
    return number('A ' + mh + ' mH coil stores ' + mJ + ' mJ. What current flows in it?' + dpNote(2), I, { dp: 2, unit: 'A', v: 'IL', g: { E: mJ / 1000, L: mh / 1000 } },
      ['Turn the rule round: I = ' + ROOT + '(2E ' + DIV + ' L).', 'Double the energy: 2 ' + TIMES + ' ' + mJ + ' = ' + (2 * mJ) + '.', 'Divide by the inductance: ' + (2 * mJ) + ' ' + DIV + ' ' + mh + ' = ' + num(x, 6) + '. mJ ' + DIV + ' mH gives amps squared.',
        'Take the square root: ' + ROOT + num(x, 6) + ' = ' + num(I, 2) + ' A.']);
  }
  // The relay coil switched off with a diode across it: its stored energy turns to heat in the coil
  // and the diode as the current dies away (most of it in the coil's own resistance).
  function coilKick(R) {
    var Lh = R.pick([0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]), mA = R.pick([50, 80, 100, 120, 150, 200, 250, 300]), Ia = mA / 1000, E = 0.5 * Lh * Ia * Ia * 1000;
    return number('A relay coil of ' + num(Lh) + ' H, with a diode across it, carries ' + mA + ' mA when it is switched off. How much energy turns to heat in the coil and the diode as its current dies away, in mJ?' + dpNote(2), E, { dp: 2, unit: 'mJ', v: 'EL', g: { L: Lh, I: Ia } },
      ['Turn mA into A. Going up a rung, divide by 1000: ' + mA + ' ' + DIV + ' 1000 = ' + num(Ia) + ' A.', lRule, 'Square the current: ' + num(Ia) + '² = ' + num(Ia * Ia) + '.',
        'Multiply by the inductance and halve it: ' + num(Ia * Ia) + ' ' + TIMES + ' ' + num(Lh) + ' ' + DIV + ' 2 = ' + num(E / 1000, 6) + ' J.', 'Turn J into mJ. Going down a rung, multiply by 1000: ' + num(E, 2) + ' mJ.']);
  }
  skill('ee-em', 'ee-stored-coil', 'Energy stored in a coil', { calc: true, hint: formula('E = ½LI².  mH ' + TIMES + ' A² gives mJ') }, function (L, R) {
    if (L === 1) return coilH(R);
    if (L === 2) return coilMH(R);
    return R.bool() ? coilIL(R) : coilKick(R);
  });
  skill('ee-em', 'ee-stored', 'Energy stored in a coil or a capacitor', { calc: true, hint: formula('A coil: E = ½LI².  A capacitor: E = ½CV².  mH ' + TIMES + ' A² gives mJ; ' + MU + 'F ' + TIMES + ' V² gives ' + MU + 'J') }, function (L, R) {
    var I, C, V, E;
    var cRule = 'Use the rule E = ½CV²: square the voltage, multiply by the capacitance, then halve it.';
    if (L === 1) {
      if (R.bool()) return coilH(R);
      C = R.pick([10, 22, 47, 100, 220, 470]); V = R.pick([5, 6, 9, 10, 12, 24]); E = C * V * V / 2;
      return number('A ' + C + ' ' + MU + 'F capacitor is charged to ' + V + ' V. How much energy does it hold, in ' + MU + 'J?', E, { unit: MU + 'J', v: 'EC', g: { C: C * 1e-6, V: V } },
        [cRule, 'Square the voltage: ' + V + '² = ' + (V * V) + '.', 'Multiply by the capacitance in ' + MU + 'F: ' + (V * V) + ' ' + TIMES + ' ' + C + ' = ' + (V * V * C) + '. ' + MU + 'F times volts squared gives ' + MU + 'J.', 'Halve it: ' + (V * V * C) + ' ' + DIV + ' 2 = ' + num(E) + ' ' + MU + 'J.']);
    }
    if (L === 2) {
      if (R.bool()) return coilMH(R);
      C = R.pick([100, 220, 330, 470, 680, 1000, 2200]); V = R.pick([48, 110, 230]); var Cf = C / 1e6; E = 0.5 * Cf * V * V;
      return number('A ' + C + ' ' + MU + 'F capacitor is charged to ' + V + ' V. How much energy does it hold, in joules?' + dpNote(2), E, { dp: 2, unit: 'J', v: 'EC', g: { C: Cf, V: V } },
        ['Turn ' + MU + 'F into F. F is two rungs up the ladder, so divide by 1 000 000: ' + C + ' ' + DIV + ' 1 000 000 = ' + num(Cf) + ' F.', cRule, 'Square the voltage: ' + V + '² = ' + (V * V) + '.',
          'Multiply by the capacitance: ' + (V * V) + ' ' + TIMES + ' ' + num(Cf) + ' = ' + num(V * V * Cf) + '.', 'Halve it: ' + num(V * V * Cf) + ' ' + DIV + ' 2 = ' + num(E, 2) + ' J.']);
    }
    var w = R.pick(['IL', 'VC', 'kick']);
    if (w === 'IL') return coilIL(R);
    if (w === 'VC') {
      C = R.pick([100, 220, 470, 1000, 2200, 4700]); var Ej = R.int(1, 40) / 2, Cf3 = C / 1e6, y = 2 * Ej / Cf3; V = Math.sqrt(y);
      return number('A ' + C + ' ' + MU + 'F capacitor holds ' + num(Ej) + ' J. What voltage is it charged to?' + dpNote(1), V, { dp: 1, unit: 'V', v: 'VC', g: { E: Ej, C: Cf3 } },
        ['Turn ' + MU + 'F into F. F is two rungs up the ladder, so divide by 1 000 000: ' + C + ' ' + DIV + ' 1 000 000 = ' + num(Cf3) + ' F.', 'Turn the rule round: V = ' + ROOT + '(2E ' + DIV + ' C).',
          'Double the energy: 2 ' + TIMES + ' ' + num(Ej) + ' = ' + num(2 * Ej) + '.', 'Divide by the capacitance: ' + num(2 * Ej) + ' ' + DIV + ' ' + num(Cf3) + ' = ' + num(y, 4) + '.', 'Take the square root: ' + ROOT + num(y, 4) + ' = ' + num(V, 1) + ' V.']);
    }
    return coilKick(R);
  });
  skill('ee-em', 'ee-tau', 'Time constants', { calc: true, hint: formula('τ = RC (the triangle: τ on top, R and C side by side; k' + OHM + ' ' + TIMES + ' ' + MU + 'F gives ms).  τ = L ' + DIV + ' R.  After one τ: 63.2% of the way.  After 5τ: more than 99%, call it done') }, function (L, R) {
    var E6 = [1, 2.2, 4.7, 10, 22, 47, 100], Rk, C, tau, Lh, r, V;
    var coverRC = 'Cover τ in the triangle. R and C sit side by side, so multiply: τ = R ' + TIMES + ' C.';
    var coverLR = 'Divide the inductance by the resistance: τ = L ' + DIV + ' R.';
    if (L === 1) {
      var w1 = R.pick(['RC', 'LR', '5tau']);
      if (w1 === 'RC') {
        Rk = R.pick(E6); C = R.pick(E6); tau = Rk * C;
        return number('A ' + num(Rk) + ' k' + OHM + ' resistor charges a ' + num(C) + ' ' + MU + 'F capacitor. Find the time constant, in ms.', tau, { unit: 'ms', v: 'RC', g: { R: Rk, C: C } },
          [coverRC, 'k' + OHM + ' times ' + MU + 'F gives ms: τ = ' + num(Rk) + ' ' + TIMES + ' ' + num(C) + '.', 'τ = ' + num(tau) + ' ms.']);
      }
      if (w1 === 'LR') {
        Lh = R.pick([0.1, 0.2, 0.5, 1, 2, 5]); r = R.pick([2, 4, 5, 10, 20, 25, 50, 100]); tau = Lh / r;
        return number('A coil has an inductance of ' + num(Lh) + ' H and a resistance of ' + r + ' ' + OHM + '. Find its time constant, in ms.', tau * 1000, { unit: 'ms', v: 'LR', g: { L: Lh, R: r } },
          [coverLR, 'τ = ' + num(Lh) + ' ' + DIV + ' ' + r + ' = ' + num(tau) + ' s.', 'Turn s into ms. Going down a rung, multiply by 1000: ' + num(tau) + ' ' + TIMES + ' 1000 = ' + num(tau * 1000) + ' ms.']);
      }
      tau = R.pick([2, 5, 8, 10, 15, 20, 25, 40, 50, 60, 100, 150, 200, 470]);
      return number('A circuit has a time constant of ' + tau + ' ms. About how long does the capacitor take to charge fully, in ms?', 5 * tau, { unit: 'ms', v: '5tau', g: { tau: tau / 1000 } },
        ['A capacitor is about fully charged after 5 time constants.', '5 ' + TIMES + ' ' + tau + ' = ' + (5 * tau) + ' ms.']);
    }
    if (L === 2) {
      var w2 = R.pick(['5RC', 'V63', 'LRm']);
      if (w2 === '5RC') {
        Rk = R.pick([10, 22, 33, 47, 68, 100, 220, 470]); C = R.pick([10, 22, 47, 100, 220, 470, 1000]); tau = Rk * C;
        return number('A ' + Rk + ' k' + OHM + ' resistor charges a ' + C + ' ' + MU + 'F capacitor. About how long does it take to charge fully, in seconds?' + dpNote(2), 5 * tau / 1000, { dp: 2, unit: 's', v: '5RC', g: { R: Rk, C: C } },
          [coverRC, 'k' + OHM + ' times ' + MU + 'F gives ms: τ = ' + Rk + ' ' + TIMES + ' ' + C + ' = ' + num(tau) + ' ms.', 'It is about fully charged after 5 time constants: 5 ' + TIMES + ' ' + num(tau) + ' = ' + num(5 * tau) + ' ms.',
            'Turn ms into s. Going up a rung, divide by 1000: ' + num(5 * tau) + ' ' + DIV + ' 1000 = ' + num(5 * tau / 1000, 2) + ' s.']);
      }
      if (w2 === 'V63') {
        Rk = R.pick([10, 22, 47, 100, 220]); C = R.pick([10, 22, 47, 100, 220, 470]); V = R.pick([12, 24, 48]); tau = Rk * C;
        return number('A ' + C + ' ' + MU + 'F capacitor charges from empty through ' + Rk + ' k' + OHM + ' from a ' + V + ' V supply. What is its voltage after ' + num(tau / 1000) + ' s?' + dpNote(2), 0.632 * V, { dp: 2, unit: 'V', v: 'V63', g: { V: V, R: Rk, C: C, t: tau / 1000 } },
          [coverRC, 'k' + OHM + ' times ' + MU + 'F gives ms: τ = ' + Rk + ' ' + TIMES + ' ' + C + ' = ' + num(tau) + ' ms, which is ' + num(tau / 1000) + ' s.', 'So ' + num(tau / 1000) + ' s is exactly one time constant.',
            'After one τ it has charged 63.2% of the way: 0.632 ' + TIMES + ' ' + V + ' = ' + num(0.632 * V, 2) + ' V.']);
      }
      var mH = R.pick([10, 20, 50, 60, 100, 150, 200, 250, 500]); r = R.pick([2, 4, 5, 8, 10, 20, 25, 40, 50]); tau = mH / r;
      return number('A ' + mH + ' mH coil has a resistance of ' + r + ' ' + OHM + '. Find its time constant, in ms.' + dpNote(2), tau, { dp: 2, unit: 'ms', v: 'LR', g: { L: mH / 1000, R: r } },
        [coverLR, 'mH ' + DIV + ' ' + OHM + ' gives ms: τ = ' + mH + ' ' + DIV + ' ' + r + '.', 'τ = ' + num(tau, 2) + ' ms.']);
    }
    var w3 = R.pick(['R-for', 'C-for', 'V37', 'I63']);
    if (w3 === 'R-for') {
      var ts = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 10]); C = R.pick([10, 22, 47, 100, 220, 470, 1000]); var tms = ts * 1000, Rr = tms / C;
      return number('A time delay needs a time constant of ' + num(ts) + ' s using a ' + C + ' ' + MU + 'F capacitor. What resistance does it need, in k' + OHM + '?' + dpNote(2), Rr, { dp: 2, unit: 'k' + OHM, v: 'R-for', g: { tau: ts, C: C } },
        ['Turn s into ms. Going down a rung, multiply by 1000: ' + num(ts) + ' ' + TIMES + ' 1000 = ' + num(tms) + ' ms.', 'Cover R in the triangle. τ sits over C, so divide: R = τ ' + DIV + ' C.',
          'ms ' + DIV + ' ' + MU + 'F gives k' + OHM + ': R = ' + num(tms) + ' ' + DIV + ' ' + C + ' = ' + num(Rr, 2) + ' k' + OHM + '.']);
    }
    if (w3 === 'C-for') {
      var t5 = R.pick([1, 2, 3, 4, 5, 6, 8, 10]); Rk = R.pick([4.7, 10, 22, 33, 47, 68, 100]); var tf = t5 / 5 * 1000, Cu = tf / Rk;
      return number('A capacitor should be about fully charged ' + t5 + ' s after it is switched on, through ' + num(Rk) + ' k' + OHM + '. What capacitance does it need, in ' + MU + 'F?' + dpNote(2), Cu, { dp: 2, unit: MU + 'F', v: 'C-for', g: { t5: t5, R: Rk } },
        ['Fully charged is about 5 time constants, so τ = ' + t5 + ' ' + DIV + ' 5 = ' + num(t5 / 5) + ' s, which is ' + num(tf) + ' ms.', 'Cover C in the triangle. τ sits over R, so divide: C = τ ' + DIV + ' R.',
          'ms ' + DIV + ' k' + OHM + ' gives ' + MU + 'F: C = ' + num(tf) + ' ' + DIV + ' ' + num(Rk) + ' = ' + num(Cu, 2) + ' ' + MU + 'F.']);
    }
    if (w3 === 'V37') {
      V = R.pick([12, 24, 48, 100, 200, 325]); Rk = R.pick([10, 22, 47, 100, 220, 470]); C = R.pick([10, 47, 100, 220, 470]); tau = Rk * C;
      return number('A ' + C + ' ' + MU + 'F capacitor charged to ' + V + ' V discharges through ' + Rk + ' k' + OHM + '. What voltage is left after ' + num(tau / 1000) + ' s?' + dpNote(2), 0.368 * V, { dp: 2, unit: 'V', v: 'V37', g: { V: V, R: Rk, C: C, t: tau / 1000 } },
        [coverRC, 'k' + OHM + ' times ' + MU + 'F gives ms: τ = ' + Rk + ' ' + TIMES + ' ' + C + ' = ' + num(tau) + ' ms, which is ' + num(tau / 1000) + ' s.', 'So ' + num(tau / 1000) + ' s is exactly one time constant.', 'After one τ it has lost 63.2% of its voltage, so 100 ' + MINUS + ' 63.2 = 36.8% is left.',
          '0.368 ' + TIMES + ' ' + V + ' = ' + num(0.368 * V, 2) + ' V.']);
    }
    Lh = R.pick([0.1, 0.2, 0.5, 1, 2]); r = R.pick([5, 10, 12, 20, 24, 40, 48]); V = R.pick([12, 24, 48]);
    var If = V / r, t1 = Lh / r * 1000;
    return number('A ' + num(Lh) + ' H coil with a resistance of ' + r + ' ' + OHM + ' is switched onto ' + V + ' V. What current flows ' + num(t1) + ' ms later?' + dpNote(2), 0.632 * If, { dp: 2, unit: 'A', v: 'I63', g: { V: V, R: r, L: Lh, t: t1 / 1000 } },
      [coverLR, 'τ = ' + num(Lh) + ' ' + DIV + ' ' + r + ' = ' + num(t1 / 1000) + ' s, which is ' + num(t1) + ' ms.', 'So ' + num(t1) + ' ms is exactly one time constant.', 'The final current: cover I in the VIR triangle. V sits over R, so divide: I = ' + V + ' ' + DIV + ' ' + r + ' = ' + num(If, 4) + ' A.',
        'After one τ it has risen 63.2% of the way: 0.632 ' + TIMES + ' ' + num(If, 4) + ' = ' + num(0.632 * If, 2) + ' A.']);
  });

  // Module 4: introduction to AC.
  // The turning coil (lesson 1): v = Vmax × sin θ, θ counted from face-on, in degrees only.
  skill('ee-ac', 'ee-coil', 'The turning coil', { calc: true, keys: [MINUS], hint: formula('v = Vmax ' + TIMES + ' sin ' + THETA + ', with ' + THETA + ' counted from face-on and the calculator in degrees') }, function (L, R) {
    var Vm, th, words, first = [];
    if (L === 1) {
      Vm = R.pick([10, 12, 24, 50, 100]); th = R.pick([30, 90, 150, 210, 270, 330]);
      words = 'is ' + th + DEG + ' past face-on';
    } else if (L === 2) {
      Vm = R.pick([10, 12, 24, 50, 100, 240]);
      do { th = R.int(1, 71) * 5; } while (th % 90 === 0 || th % 30 === 0);
      words = 'has turned ' + th + DEG + ' from face-on';
    } else {
      Vm = R.pick([12, 24, 50, 100, 240]); var n = R.int(1, 17) * 5, w = R.pick(['short', 'edge1', 'edge2']);
      if (w === 'short') { th = 360 - n; words = 'is ' + n + DEG + ' short of coming back face-on'; first = ['Count ' + THETA + ' from face-on: a whole turn is 360' + DEG + ', so ' + THETA + ' = 360' + DEG + ' ' + MINUS + ' ' + n + DEG + ' = ' + th + DEG + '.']; }
      else if (w === 'edge1') { th = 90 + n; words = 'is ' + n + DEG + ' past edge-on, in the first half of its turn'; first = ['Count ' + THETA + ' from face-on: edge-on is 90' + DEG + ' in the first half, so ' + THETA + ' = 90' + DEG + ' + ' + n + DEG + ' = ' + th + DEG + '.']; }
      else { th = 270 + n; words = 'is ' + n + DEG + ' past edge-on, in the second half of its turn'; first = ['Count ' + THETA + ' from face-on: edge-on is 270' + DEG + ' in the second half, so ' + THETA + ' = 270' + DEG + ' + ' + n + DEG + ' = ' + th + DEG + '.']; }
    }
    var sn = Math.sin(th * Math.PI / 180), v = Vm * sn;
    if (Math.abs(sn) < 1e-12) sn = 0;
    var exact = Math.abs(v * 2 - Math.round(v * 2)) < 1e-9;
    return number('A coil whose EMF peaks at ' + Vm + ' V ' + words + '. What is its EMF?' + (exact ? '' : dpNote(2)), v, { dp: exact ? null : 2, unit: 'V', v: 'coil-' + (L === 3 ? 'words' : 'deg'), g: { Vmax: Vm, theta: th } },
      first.concat(['Put in the numbers: v = ' + Vm + ' ' + TIMES + ' sin ' + th + DEG + '.', 'Find the sine, calculator in degrees: v = ' + Vm + ' ' + TIMES + ' ' + num(sn, 4) + '.',
        'Multiply: v = ' + (exact ? trim(v, 1) : num(v, 2)) + ' V.' + (v < 0 ? ' The minus sign says the EMF pushes the other way.' : '')]));
  });
  skill('ee-ac', 'ee-freq', 'Frequency, period and ω', { calc: true, keys: [MINUS], hint: formula('f = 1 ' + DIV + ' T and T = 1 ' + DIV + ' f (the triangle: 1 on top, f and T side by side).  ω = 2' + PI + 'f, in rad/s') }, function (L, R) {
    var EXACT = [20, 25, 40, 50, 80, 100, 125, 200, 250, 400, 500, 1000], f, T, w;
    var coverF = 'Cover f in the triangle. 1 sits over T, so divide: f = 1 ' + DIV + ' T.', coverT = 'Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' f.';
    var wRule = 'Use the rule ω = 2' + PI + 'f: multiply the frequency by 2' + PI + '.';
    if (L === 1) {
      f = R.pick(EXACT); T = 1000 / f;
      if (R.bool()) return number(R.pick(['A waveform repeats every ', 'One cycle of a wave takes ']) + num(T) + ' ms. Find its frequency.', f, { unit: 'Hz', v: 'f', g: { T: T } },
        ['Turn ms into s. Going up a rung, divide by 1000: ' + num(T) + ' ' + DIV + ' 1000 = ' + num(T / 1000) + ' s.', coverF, 'f = 1 ' + DIV + ' ' + num(T / 1000) + ' = ' + f + ' Hz.']);
      return number(R.pick(['A supply runs at ', 'A signal has a frequency of ']) + f + ' Hz. Find its period, in ms.', T, { unit: 'ms', v: 'T', g: { f: f } },
        [coverT, 'T = 1 ' + DIV + ' ' + f + ' = ' + num(T / 1000) + ' s.', 'Turn s into ms. Going down a rung, multiply by 1000: ' + num(T / 1000) + ' ' + TIMES + ' 1000 = ' + num(T) + ' ms.']);
    }
    if (L === 2) {
      var w2 = R.pick(['T', 'w', 'fw']);
      if (w2 === 'T') {
        f = R.pick([60, 15, 30, 45, 70, 75, 90, 120, 150, 300, 600, 1500]); T = 1000 / f;
        return number('A supply runs at ' + f + ' Hz. Find its period, in ms.' + dpNote(2), T, { dp: 2, unit: 'ms', v: 'T', g: { f: f } },
          [coverT, 'T = 1 ' + DIV + ' ' + f + ' = ' + num(T / 1000, 6) + ' s.', 'Turn s into ms. Going down a rung, multiply by 1000: ' + num(T / 1000, 6) + ' ' + TIMES + ' 1000 = ' + num(T, 2) + ' ms.']);
      }
      if (w2 === 'w') {
        f = R.pick([25, 50, 60, 100, 120, 200, 400, 500, 1000]); w = 2 * Math.PI * f;
        return number('A sine wave has a frequency of ' + f + ' Hz. Find its angular velocity ω.' + dpNote(1), w, { dp: 1, unit: 'rad/s', v: 'w', g: { f: f } },
          [wRule, 'ω = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' = ' + num(w, 1) + ' rad/s.']);
      }
      w = R.int(30, 600) * 5; f = w / (2 * Math.PI);
      return number('A sine wave turns at ω = ' + w + ' rad/s. Find its frequency.' + dpNote(1), f, { dp: 1, unit: 'Hz', v: 'fw', g: { w: w } },
        ['Turn the rule round: f = ω ' + DIV + ' 2' + PI + '.', 'f = ' + w + ' ' + DIV + ' (2 ' + TIMES + ' ' + PI + ') = ' + num(f, 1) + ' Hz.']);
    }
    var w3 = R.pick(['scope', 'wT', 'Tw', 'vt']);
    if (w3 === 'vt') {
      // The voltage at a moment, the simplest way: the share of a cycle as degrees, then the sine.
      f = R.pick([50, 60, 100]); T = 1000 / f;
      var Vp = R.pick([10, 50, 100, 230, 325]), tm, th;
      do { tm = R.int(1, Math.floor(T * 2)) / 2; th = 360 * tm / T; } while (Math.abs(th % 90) < 1e-9);
      var sv = Math.sin(th * Math.PI / 180), vv = Vp * sv;
      return number('A ' + f + ' Hz sine wave peaks at ' + Vp + ' V. What is its voltage ' + num(tm) + ' ms after it passes zero going up?' + dpNote(2), vv, { dp: 2, unit: 'V', v: 'vt', g: { f: f, Vp: Vp, t: tm } },
        [coverT + ' T = 1 ' + DIV + ' ' + f + ' = ' + num(T / 1000, 6) + ' s, which is ' + trim(T, 3) + ' ms.', 'Find how far round it is: ' + THETA + ' = t ' + DIV + ' T ' + TIMES + ' 360' + DEG + ' = ' + num(tm) + ' ' + DIV + ' ' + trim(T, 3) + ' ' + TIMES + ' 360' + DEG + ' = ' + trim(th, 2) + DEG + '.',
          'Find the sine, calculator in degrees: v = ' + Vp + ' ' + TIMES + ' sin ' + trim(th, 2) + DEG + ' = ' + Vp + ' ' + TIMES + ' ' + num(sv, 4) + ' = ' + num(vv, 2) + ' V.',
          'In radians it is the same sum: 2' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(tm / 1000) + ' = ' + num(2 * Math.PI * f * tm / 1000, 4) + ' rad, and sin of that, with the calculator in radians, gives the same ' + num(vv, 2) + ' V.']);
    }
    if (w3 === 'scope') {
      var c, d, tdiv;
      do { c = R.int(1, 4); d = R.pick([2, 2.5, 3, 4, 5, 6, 8, 10]); tdiv = R.pick([0.5, 1, 2, 5, 10]); } while (c * d > 10);
      var span = c * d, total = span * tdiv; T = total / c; f = 1000 / T;
      return number('On a scope set to ' + num(tdiv) + ' ms per division, ' + (c === 1 ? 'one cycle spans ' : c + ' whole cycles span ') + num(span) + ' divisions. Find the frequency.' + dpNote(1), f, { dp: 1, unit: 'Hz', v: 'scope', g: { cycles: c, divs: span, tdiv: tdiv } },
        ['Time across the divisions: ' + num(span) + ' ' + TIMES + ' ' + num(tdiv) + ' = ' + num(total) + ' ms.'].concat(c > 1 ? ['One cycle takes ' + num(total) + ' ' + DIV + ' ' + c + ' = ' + num(T) + ' ms.'] : []).concat([
          'Turn ms into s. Going up a rung, divide by 1000: ' + num(T) + ' ' + DIV + ' 1000 = ' + num(T / 1000) + ' s.', coverF, 'f = 1 ' + DIV + ' ' + num(T / 1000) + ' = ' + num(f, 1) + ' Hz.']));
    }
    if (w3 === 'wT') {
      T = R.pick([1, 2, 2.5, 4, 5, 8, 10, 12.5, 16, 20, 25, 40, 50]); f = 1000 / T; w = 2 * Math.PI * f;
      return number('One cycle of a sine wave takes ' + num(T) + ' ms. Find its angular velocity ω.' + dpNote(1), w, { dp: 1, unit: 'rad/s', v: 'wT', g: { T: T } },
        ['Turn ms into s: ' + num(T) + ' ' + DIV + ' 1000 = ' + num(T / 1000) + ' s.', coverF, 'f = 1 ' + DIV + ' ' + num(T / 1000) + ' = ' + num(f) + ' Hz.', wRule, 'ω = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(f) + ' = ' + num(w, 1) + ' rad/s.']);
    }
    w = R.pick([100, 250, 314, 377, 500, 628, 754, 1000, 1257, 2000, 2513, 3000, 5000]); T = 2 * Math.PI / w * 1000;
    return number('A sine wave turns at ω = ' + w + ' rad/s. Find its period, in ms.' + dpNote(2), T, { dp: 2, unit: 'ms', v: 'Tw', g: { w: w } },
      ['One cycle is 2' + PI + ' radians, so T = 2' + PI + ' ' + DIV + ' ω.', 'T = 2 ' + TIMES + ' ' + PI + ' ' + DIV + ' ' + w + ' = ' + num(T / 1000, 6) + ' s.', 'Turn s into ms. Going down a rung, multiply by 1000: ' + num(T, 2) + ' ms.']);
  });
  skill('ee-ac', 'ee-factors', 'Peak, average, RMS and the wave factors', { calc: true, hint: formula('RMS = 0.707 ' + TIMES + ' peak.  Peak = 1.414 ' + TIMES + ' RMS.  Peak to peak = 2 ' + TIMES + ' peak.  Average over a half cycle = 0.637 ' + TIMES + ' peak.  Form factor = RMS ' + DIV + ' average = 1.11.  Crest factor = peak ' + DIV + ' RMS = 1.414') }, function (L, R) {
    var SUPPLY = [12, 24, 48, 110, 230], rms, pk, x;
    var pkRule = 'Use the rule peak = 1.414 ' + TIMES + ' RMS.', rmsRule = 'Use the rule RMS = 0.707 ' + TIMES + ' peak.', avgRule = 'Use the rule average = 0.637 ' + TIMES + ' peak. It is the average over one half cycle.';
    function rmsGiven() { return R.bool() ? R.pick(SUPPLY) : R.int(5, 250); }
    function said(r) { return SUPPLY.indexOf(r) >= 0 && R.bool() ? 'A ' + r + ' V AC supply is a sine wave, and ' + r + ' V is its RMS value.' : 'A meter reads a sine wave as ' + r + ' V RMS.'; }
    if (L === 1) {
      var w1 = R.pick(['peak', 'rms', 'p2p']);
      if (w1 === 'peak') {
        rms = rmsGiven(); x = 1.414 * rms;
        return number(said(rms) + ' Find its peak voltage.' + dpNote(1), x, { dp: 1, unit: 'V', v: 'peak', g: { rms: rms } }, [pkRule, 'Peak = 1.414 ' + TIMES + ' ' + rms + ' = ' + num(x, 1) + ' V.']);
      }
      pk = R.int(5, 400);
      if (w1 === 'rms') { x = 0.707 * pk; return number('A scope shows a sine wave with a peak of ' + pk + ' V. Find its RMS value.' + dpNote(1), x, { dp: 1, unit: 'V', v: 'rms', g: { pk: pk } }, [rmsRule, 'RMS = 0.707 ' + TIMES + ' ' + pk + ' = ' + num(x, 1) + ' V.']); }
      return number('A scope shows a sine wave with a peak of ' + pk + ' V. Find its peak-to-peak voltage.', 2 * pk, { unit: 'V', v: 'p2p', g: { pk: pk } },
        ['Peak to peak runs from the top of the wave to the bottom: twice the peak.', '2 ' + TIMES + ' ' + pk + ' = ' + (2 * pk) + ' V.']);
    }
    if (L === 2) {
      var w2 = R.pick(['avg', 'p2pR', 'avgR']);
      if (w2 === 'avg') {
        pk = R.int(5, 400); x = 0.637 * pk;
        return number('A sine wave has a peak of ' + pk + ' V. Find its average value over a half cycle.' + dpNote(1), x, { dp: 1, unit: 'V', v: 'avg', g: { pk: pk } }, [avgRule, 'Average = 0.637 ' + TIMES + ' ' + pk + ' = ' + num(x, 1) + ' V.']);
      }
      rms = rmsGiven(); pk = 1.414 * rms;
      if (w2 === 'p2pR') return number(said(rms) + ' Find its peak-to-peak voltage.' + dpNote(1), 2 * pk, { dp: 1, unit: 'V', v: 'p2pR', g: { rms: rms } },
        [pkRule, 'Peak = 1.414 ' + TIMES + ' ' + rms + ' = ' + num(pk) + ' V.', 'Peak to peak is twice the peak: 2 ' + TIMES + ' ' + num(pk) + ' = ' + num(2 * pk, 1) + ' V.']);
      return number(said(rms) + ' Find its average value over a half cycle.' + dpNote(1), 0.637 * pk, { dp: 1, unit: 'V', v: 'avgR', g: { rms: rms } },
        [pkRule, 'Peak = 1.414 ' + TIMES + ' ' + rms + ' = ' + num(pk) + ' V.', avgRule, 'Average = 0.637 ' + TIMES + ' ' + num(pk) + ' = ' + num(0.637 * pk, 1) + ' V.']);
    }
    var w3 = R.pick(['rmsP2P', 'ff', 'cf', 'meter']);
    if (w3 === 'rmsP2P') {
      var pp = R.int(10, 800); pk = pp / 2; x = 0.707 * pk;
      return number('A scope shows a sine wave ' + pp + ' V from peak to peak. Find its RMS value.' + dpNote(1), x, { dp: 1, unit: 'V', v: 'rmsP2P', g: { p2p: pp } },
        ['Halve it for the peak: ' + pp + ' ' + DIV + ' 2 = ' + num(pk) + ' V.', rmsRule, 'RMS = 0.707 ' + TIMES + ' ' + num(pk) + ' = ' + num(x, 1) + ' V.']);
    }
    pk = R.int(10, 400); rms = 0.707 * pk; var avg = 0.637 * pk;
    if (w3 === 'ff') return number('A sine wave has a peak of ' + pk + ' V, an RMS value of ' + num(rms) + ' V and a half-cycle average of ' + num(avg) + ' V. Find its form factor.' + dpNote(2), rms / avg, { dp: 2, v: 'ff', g: { pk: pk } },
      ['Form factor = RMS ' + DIV + ' average.', num(rms) + ' ' + DIV + ' ' + num(avg) + ' = ' + num(rms / avg, 2) + '. Every sine wave gives the same.']);
    if (w3 === 'cf') return number('A sine wave has a peak of ' + pk + ' V and an RMS value of ' + num(rms) + ' V. Find its crest factor.' + dpNote(2), pk / rms, { dp: 2, v: 'cf', g: { pk: pk } },
      ['Crest factor = peak ' + DIV + ' RMS.', pk + ' ' + DIV + ' ' + num(rms) + ' = ' + num(pk / rms, 2) + '. Every sine wave gives the same.']);
    var av = R.int(5, 210);
    return number('A meter measures the half-cycle average of a sine wave as ' + av + ' V. Use the form factor, 1.11, to find its RMS value.' + dpNote(1), 1.11 * av, { dp: 1, unit: 'V', v: 'meter', g: { avg: av } },
      ['Form factor = RMS ' + DIV + ' average, so RMS = 1.11 ' + TIMES + ' average.', 'RMS = 1.11 ' + TIMES + ' ' + av + ' = ' + num(1.11 * av, 1) + ' V.']);
  });
  skill('ee-ac', 'ee-phase', 'Phase difference', { calc: true, keys: [MINUS], hint: formula(PHI + ' = 360' + DEG + ' ' + TIMES + ' ' + DELTA + 't ' + DIV + ' T.  The wave that reaches its peak first leads') }, function (L, R) {
    var rule0 = 'Use the rule ' + PHI + ' = 360' + DEG + ' ' + TIMES + ' ' + DELTA + 't ' + DIV + ' T: the shift is that share of a whole cycle.';
    var T, dt, f, phi;
    var names = R.pick([['A', 'B'], ['the current', 'the voltage'], ['v_1', 'v_2'], ['the red trace', 'the blue trace']]);
    if (L === 1) {
      T = R.pick([4, 8, 10, 20, 40]); dt = R.int(1, T / 2); phi = 360 * dt / T;
      return number('Two sine waves of the same frequency have a period of ' + T + ' ms, and ' + names[0] + ' reaches its peak ' + dt + ' ms before ' + names[1] + '. Find the phase difference in degrees.', phi, { unit: DEG, v: 'phi', g: { dt: dt, T: T } },
        [rule0, DELTA + 't ' + DIV + ' T = ' + dt + ' ' + DIV + ' ' + T + ' = ' + num(dt / T) + ' of a cycle.', PHI + ' = 360 ' + TIMES + ' ' + num(dt / T) + ' = ' + num(phi) + DEG + '.',
          phi === 180 ? 'Half a cycle apart: the two are in antiphase, ' + num(phi) + DEG + '.' : 'The first to peak leads, so ' + names[0] + ' leads by ' + num(phi) + DEG + '.']);
    }
    if (L === 2) {
      f = R.pick([50, 60, 100, 400]); var lim = 500 / f, dtm;
      do { dtm = R.int(1, 40) / (f === 400 ? 20 : f === 100 ? 4 : 2); } while (dtm >= lim);
      phi = 360 * dtm / 1000 * f;
      return number('Two ' + f + ' Hz waves are shifted in time: ' + names[0] + ' reaches its peak ' + num(dtm) + ' ms before ' + names[1] + '. Find the phase difference in degrees.' + dpNote(1), phi, { dp: 1, unit: DEG, v: 'phi-f', g: { dt: dtm, f: f } },
        ['Turn ms into s. Going up a rung, divide by 1000: ' + num(dtm) + ' ' + DIV + ' 1000 = ' + num(dtm / 1000) + ' s.', 'Dividing by T is the same as multiplying by f, so ' + PHI + ' = 360' + DEG + ' ' + TIMES + ' ' + DELTA + 't ' + TIMES + ' f.',
          PHI + ' = 360 ' + TIMES + ' ' + num(dtm / 1000) + ' ' + TIMES + ' ' + f + ' = ' + num(phi, 1) + DEG + '.', 'The first to peak leads, so ' + names[0] + ' leads by ' + num(phi, 1) + DEG + '.']);
    }
    var w = R.pick(['signed', 'dt', 'div']);
    if (w === 'signed') {
      f = R.pick([50, 60]); T = 1000 / f; var t1, t2;
      do { t1 = R.int(0, 16) / 2; t2 = R.int(0, 16) / 2; } while (t1 === t2 || Math.abs(t2 - t1) >= T / 2);
      var sh = Math.abs(t2 - t1), deg = 360 * sh / T, signed = t2 > t1 ? -deg : deg;
      return number('Two ' + f + ' Hz voltages: v_1 reaches its peak at t = ' + num(t1) + ' ms and v_2 at t = ' + num(t2) + ' ms. Give the phase of v_2 relative to v_1 in degrees, negative if it lags.' + dpNote(1), signed, { dp: 1, unit: DEG, v: 'signed', g: { t1: t1, t2: t2, f: f } },
        ['Find the shift: ' + num(Math.max(t1, t2)) + ' ' + MINUS + ' ' + num(Math.min(t1, t2)) + ' = ' + num(sh) + ' ms.', 'Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' ' + f + ' = ' + num(T / 1000, 6) + ' s, which is ' + trim(T, 3) + ' ms.',
          rule0, PHI + ' = 360 ' + TIMES + ' ' + num(sh) + ' ' + DIV + ' ' + trim(T, 3) + ' = ' + num(deg, 1) + DEG + '.',
          t2 > t1 ? 'v_2 peaks later, so it lags: ' + num(-deg, 1) + DEG + '.' : 'v_2 peaks first, so it leads: ' + num(deg, 1) + DEG + '.']);
    }
    if (w === 'dt') {
      f = R.pick([50, 60, 400]); T = 1000 / f; phi = R.pick([10, 15, 20, 30, 36, 40, 45, 60, 72, 75, 90, 120, 135, 150]); dt = phi / 360 * T;
      return number('Two ' + f + ' Hz waves are ' + phi + DEG + ' apart. How far apart in time are their peaks, in ms?' + dpNote(2), dt, { dp: 2, unit: 'ms', v: 'dt', g: { phi: phi, f: f } },
        ['Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' ' + f + ' = ' + num(T / 1000, 6) + ' s, which is ' + trim(T, 3) + ' ms.', 'Turn the rule round: ' + DELTA + 't = ' + PHI + ' ' + DIV + ' 360' + DEG + ' ' + TIMES + ' T.',
          DELTA + 't = ' + phi + ' ' + DIV + ' 360 ' + TIMES + ' ' + trim(T, 3) + ' = ' + num(dt, 2) + ' ms.']);
    }
    var cyc = R.pick([4, 5, 6, 8, 10]), d = R.int(1, cyc - 1) / 2;
    phi = 360 * d / cyc;
    return number('On a scope, one cycle spans ' + cyc + ' divisions. The red trace reaches its peak ' + num(d) + ' ' + plural(d, 'division', 'divisions') + ' before the blue trace. Find the phase difference in degrees.' + dpNote(1), phi, { dp: 1, unit: DEG, v: 'div', g: { d: d, cyc: cyc } },
      ['Count both in divisions: the time per division cancels out.', rule0, PHI + ' = 360 ' + TIMES + ' ' + num(d) + ' ' + DIV + ' ' + cyc + ' = ' + num(phi, 1) + DEG + '.', 'The red trace peaks first, so it leads by ' + num(phi, 1) + DEG + '.']);
  });


  // ---------- the electrical curriculum, Stage 2: Modules 5 to 8 (docs/courses/electrical/CURRICULUM.md) ----------
  // Worked as Stage 1 is: one action a line, the numbers written in again. The VIR triangle for
  // every I = V ÷ R, with X or Z in R's place for I = V ÷ X and I = V ÷ Z; a rule in one line where
  // a corner would hold a product, a power or a root (X_L = 2πfL, f_r = 1 ÷ (2π√(LC)),
  // Q_C = P × (tan φ1 − tan φ2), R = ρL ÷ A, ζ = (R ÷ 2) × √(C ÷ L)). Single-phase skills use
  // 230 V or 110 V; three-phase skills use 400 V or 440 V line with √3, never P = VI on a
  // three-phase supply. A constant a sum needs (copper's ρ and α, aluminium's ρ) is given in the
  // question. Currents in an equation are written I₁, I₂ so a number can stand in front of them.
  var SUBN = ['₀', '₁', '₂', '₃'], RT3 = Math.sqrt(3);
  function dg(x) { return x * 180 / Math.PI; }
  // 1.72 × 10^{−8}: a small or large number as a calculator shows it.
  function sci(x, n) {
    if (!x) return '0';
    var e = Math.floor(Math.log10(Math.abs(x)) + 1e-12), m = sig(x / Math.pow(10, e), n || 4);
    if (Math.abs(Number(m.replace(MINUS, '-'))) >= 10) { e++; m = sig(x / Math.pow(10, e), n || 4); }
    return e === 0 ? m : m + ' ' + TIMES + ' 10^{' + (e < 0 ? MINUS : '') + Math.abs(e) + '}';
  }
  // A coefficient in front of a letter: 6I₁, and I₁ alone for 1.
  function co(k, v) { return (Math.abs(k - 1) < 1e-9 ? '' : num(round(k, 6))) + v; }
  function mhLine(mH) { return 'Turn mH into H. Going up a rung, divide by 1000: ' + num(mH) + ' ' + DIV + ' 1000 = ' + num(mH / 1000) + ' H.'; }
  function xlLine(f, H) { return 'Use the rule X_L = 2' + PI + 'fL: X_L = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(f) + ' ' + TIMES + ' ' + num(H) + ' = ' + trim(2 * Math.PI * f * H, 3) + ' ' + OHM + '.'; }
  function xcLine(f, uF) {
    return 'Use the rule X_C = 1 ' + DIV + ' (2' + PI + 'fC), with C in farads: X_C = 1 ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + num(f) + ' ' + TIMES + ' ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6}) = ' + trim(1 / (2 * Math.PI * f * uF * 1e-6), 3) + ' ' + OHM + '.';
  }
  function periodLine(f) { return 'Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' ' + num(f) + ' = ' + sig(1 / f, 5) + ' s, which is ' + trim(1000 / f, 3) + ' ms.'; }
  function ohmR(V, r, who, I, dp) { return 'Cover I in the triangle. V sits over R, so divide: ' + who + ' = ' + trim(V, 4) + ' ' + DIV + ' ' + trim(r, 4) + ' = ' + (dp == null ? trim(I, 4) : num(I, dp)) + ' A.'; }
  function ohmX(V, x, xn, who, I, dp) { return 'Cover I in the triangle, with ' + xn + ' in R\'s place. V sits over ' + xn + ', so divide: ' + who + ' = ' + trim(V, 4) + ' ' + DIV + ' ' + trim(x, 3) + ' = ' + (dp == null ? trim(I, 4) : num(I, dp)) + ' A.'; }

  // Module 5: single-phase AC.
  skill('ee-1ph', 'ee-civil', 'CIVIL: which leads, and by how much', { calc: true, keys: [MINUS], hint: rule('CIVIL: in a C, I leads V; V leads I in an L. In a pure coil or capacitor they are a quarter cycle apart: 90' + DEG + ', which takes T ' + DIV + ' 4, with T = 1 ' + DIV + ' f.') }, function (L, R) {
    var cap = R.bool(), what = cap ? 'capacitor' : 'coil', f, T;
    var civil = cap ? 'CIVIL: in a C, I leads V.' : 'CIVIL: V leads I in an L.';
    var quarter = 'A pure ' + what + ' puts them a quarter cycle apart, which is 90' + DEG + '.';
    var part = cap ? num(R.pick([2.2, 4.7, 10, 22, 47, 100])) + ' ' + MU + 'F capacitor' : R.pick([10, 50, 100, 150, 200, 500]) + ' mH coil';
    var qLine = function (f) { return 'A quarter cycle is T ' + DIV + ' 4: ' + trim(1000 / f, 3) + ' ' + DIV + ' 4 = ' + num(250 / f, 2) + ' ms.'; };
    if (L === 1) {
      var V = R.pick([230, 110]); f = R.pick([50, 60]);
      var on = an(part) + ' sits on a ' + V + ' V, ' + f + ' Hz supply. Take it as pure.';
      if (R.bool()) return number(on + ' Give the phase of its current relative to its voltage in degrees, negative if it lags.', cap ? 90 : -90, { unit: DEG, v: 'phase', g: { cap: cap } },
        [civil + (cap ? ' So the current leads.' : ' So the current lags.'), quarter, cap ? 'Leading counts as positive: +90' + DEG + '.' : 'Lagging counts as negative: ' + MINUS + '90' + DEG + '.']);
      return number(on + ' How long after its ' + (cap ? 'current' : 'voltage') + ' peaks does its ' + (cap ? 'voltage' : 'current') + ' peak, in ms?' + dpNote(2), 250 / f, { dp: 2, unit: 'ms', v: 'ms', g: { f: f } },
        [civil + (cap ? ' So the current peaks first.' : ' So the voltage peaks first.'), quarter, periodLine(f), qLine(f)]);
    }
    if (L === 2) {
      f = R.pick([50, 60, 100, 400]);
      var tq = 250 / f, given = R.bool() ? 'voltage' : 'current', first = cap ? 'current' : 'voltage', other = given === 'voltage' ? 'current' : 'voltage', later = given === first, t0;
      do { t0 = R.int(1, 30) * (f >= 100 ? 0.1 : 0.5); t0 = round(t0, 1); } while (!later && t0 <= tq + 0.05);
      var ans = later ? t0 + tq : t0 - tq;
      return number('A pure ' + what + ' is on a ' + f + ' Hz supply. Its ' + given + ' peaks at t = ' + num(t0) + ' ms. ' + (later ? 'When is the next ' + other + ' peak, in ms?' : 'When was the ' + other + ' peak just before it, in ms?') + dpNote(2), ans,
        { dp: 2, unit: 'ms', v: 'next', g: { f: f, t0: t0, later: later } },
        [civil + ' So the ' + first + ' peaks first.', quarter, periodLine(f), 'A quarter cycle is T ' + DIV + ' 4: ' + trim(1000 / f, 3) + ' ' + DIV + ' 4 = ' + trim(tq, 4) + ' ms.',
          'The ' + other + ' peaks a quarter cycle ' + (later ? 'later: ' + num(t0) + ' + ' + trim(tq, 4) : 'earlier: ' + num(t0) + ' ' + MINUS + ' ' + trim(tq, 4)) + ' = ' + num(ans, 2) + ' ms.']);
    }
    if (R.bool()) {
      f = R.pick([50, 60, 100, 200, 400, 1000]); T = 1000 / f;
      var dt = T / 4, leads = R.bool();
      return number('On a ' + f + ' Hz supply, a scope shows a component\'s current peaking ' + trim(dt, 3) + ' ms ' + (leads ? 'before' : 'after') + ' its voltage. Give the phase of the current relative to the voltage in degrees, negative if it lags.', leads ? 90 : -90,
        { unit: DEG, v: 'scope', g: { f: f, dt: dt, leads: leads } },
        [periodLine(f), 'Use the rule ' + PHI + ' = 360' + DEG + ' ' + TIMES + ' ' + DELTA + 't ' + DIV + ' T: 360 ' + TIMES + ' ' + trim(dt, 3) + ' ' + DIV + ' ' + trim(T, 3) + ' = 90' + DEG + '.',
          leads ? 'The current peaks first, so it leads: +90' + DEG + '.' : 'The current peaks later, so it lags: ' + MINUS + '90' + DEG + '.',
          leads ? 'CIVIL: in a C, I leads V. So the component is a capacitor.' : 'CIVIL: V leads I in an L. So the component is a coil.']);
    }
    var gap = R.pick([5, 2.5, 1.25, 0.625, 4, 2, 1, 0.5, 0.25]);
    return number('A pure ' + what + '\'s current peaks ' + num(gap) + ' ms ' + (cap ? 'before' : 'after') + ' its voltage. What is the supply frequency?', 250 / gap, { unit: 'Hz', v: 'freq', g: { dt: gap } },
      [civil + ' The gap is a quarter cycle.', 'A whole cycle is four quarters: T = 4 ' + TIMES + ' ' + num(gap) + ' = ' + num(4 * gap) + ' ms, which is ' + num(4 * gap / 1000) + ' s.',
        'Cover f in the triangle. 1 sits over T, so divide: f = 1 ' + DIV + ' ' + num(4 * gap / 1000) + ' = ' + num(250 / gap) + ' Hz.']);
  });
  skill('ee-1ph', 'ee-par-ac', 'A resistor in parallel with a coil or capacitor', { calc: true, hint: formula('I_R = V ' + DIV + ' R and I_X = V ' + DIV + ' X, by the VIR triangle.  I = ' + ROOT + '(I_R² + I_X²).  tan ' + PHI + ' = I_X ' + DIV + ' I_R.  Power factor = cos ' + PHI + ' = I_R ' + DIV + ' I') }, function (L, R) {
    var V = R.pick([230, 110]), cap = R.bool(), what = cap ? 'capacitor' : 'coil', xn = cap ? 'X_C' : 'X_L', r, x, f = 50, mH, uF, pre = [], g;
    var addRule = 'The voltage is shared and the branch currents are 90' + DEG + ' apart, so they add like the sides of a right-angled triangle: I = ' + ROOT + '(I_R² + I_X²).';
    if (L === 1) {
      r = R.int(10, 120); x = R.int(10, 120);
      g = { V: V, R: r, X: x };
      var IR1 = V / r, IX1 = V / x, I1 = Math.hypot(IR1, IX1);
      return number('A ' + r + ' ' + OHM + ' resistor is in parallel with a pure ' + what + ' whose reactance is ' + x + ' ' + OHM + ', across a ' + V + ' V supply. Find the supply current.' + dpNote(2), I1, { dp: 2, unit: 'A', v: 'I', g: g },
        [ohmR(V, r, 'I_R', IR1), ohmX(V, x, xn, 'I_X', IX1), addRule, 'I = ' + ROOT + '(' + trim(IR1, 4) + '² + ' + trim(IX1, 4) + '²) = ' + num(I1, 2) + ' A.']);
    }
    f = L === 2 ? 50 : R.pick([50, 60]);
    do {
      r = R.int(1, 30) * 5;
      if (cap) { uF = R.pick([4.7, 10, 15, 22, 33, 47, 68, 100]); x = 1 / (2 * Math.PI * f * uF * 1e-6); }
      else { mH = R.int(2, 50) * 10; x = 2 * Math.PI * f * mH / 1000; }
    } while (x < r / 4 || x > r * 4);
    pre = cap ? [xcLine(f, uF)] : [mhLine(mH), xlLine(f, mH / 1000)];
    g = cap ? { V: V, R: r, C: uF, f: f } : { V: V, R: r, L: mH, f: f };
    var said = an(r + ' ' + OHM, false) + ' resistor is in parallel with a pure ' + (cap ? num(uF) + ' ' + MU + 'F capacitor' : mH + ' mH coil') + ' across a ' + V + ' V, ' + f + ' Hz supply.';
    var IR = V / r, IX = V / x, I = Math.hypot(IR, IX), phi = dg(Math.atan(IX / IR));
    var branches = pre.concat([ohmR(V, r, 'I_R', IR), ohmX(V, x, xn, 'I_X', IX)]);
    var toa = 'SOH CAH TOA: I_X is opposite the angle and I_R is next to it, so cover T in TOA: tan ' + PHI + ' = I_X ' + DIV + ' I_R.';
    var ang = PHI + ' = tan^{' + MINUS + '1}(' + trim(IX, 4) + ' ' + DIV + ' ' + trim(IR, 4) + ') = ' + num(phi, 1) + DEG + '.';
    var civ = cap ? 'CIVIL: in a C, I leads V, so the supply current leads the voltage.' : 'CIVIL: V leads I in an L, so the supply current lags the voltage.';
    if (L === 2) {
      if (R.bool()) return number(said + ' Find the supply current.' + dpNote(2), I, { dp: 2, unit: 'A', v: 'I', g: g },
        branches.concat([addRule, 'I = ' + ROOT + '(' + trim(IR, 4) + '² + ' + trim(IX, 4) + '²) = ' + num(I, 2) + ' A.']));
      return number(said + ' By how many degrees does the supply current ' + (cap ? 'lead' : 'lag') + ' the voltage?' + dpNote(1), phi, { dp: 1, unit: DEG, v: 'phi', g: g },
        branches.concat([toa, ang, civ]));
    }
    if (R.bool()) {
      var pf = IR / I;
      return number(said + ' Find the power factor of the supply current.' + dpNote(2), pf, { dp: 2, v: 'pf', g: g },
        branches.concat([addRule, 'I = ' + ROOT + '(' + trim(IR, 4) + '² + ' + trim(IX, 4) + '²) = ' + trim(I, 4) + ' A.',
          'SOH CAH TOA: I_R is next to the angle and I is the longest side, so cover C in CAH: cos ' + PHI + ' = I_R ' + DIV + ' I.', 'Power factor = cos ' + PHI + ' = ' + trim(IR, 4) + ' ' + DIV + ' ' + trim(I, 4) + ' = ' + num(pf, 2) + '.']));
    }
    var Is = round(I, 2), IXs = Math.sqrt(Is * Is - IR * IR);
    return number(an(r + ' ' + OHM) + ' heater is in parallel with a pure ' + what + ' across a ' + V + ' V supply. An ammeter in the supply reads ' + num(Is, 2) + ' A. Find the current in the ' + what + '.' + dpNote(2), IXs,
      { dp: 2, unit: 'A', v: 'IX', g: { V: V, R: r, I: Is } },
      [ohmR(V, r, 'I_R', IR), 'The branch currents are 90' + DEG + ' apart, so I² = I_R² + I_X², and I_X = ' + ROOT + '(I² ' + MINUS + ' I_R²).',
        'I_X = ' + ROOT + '(' + num(Is, 2) + '² ' + MINUS + ' ' + trim(IR, 4) + '²) = ' + num(IXs, 2) + ' A.']);
  });
  skill('ee-1ph', 'ee-resonance', 'Series resonance', { calc: true, hint: formula('f_r = 1 ' + DIV + ' (2' + PI + ROOT + '(LC)).  At resonance X_L = X_C, so I = V ' + DIV + ' R.  Q = X_L ' + DIV + ' R.  Bandwidth = f_r ' + DIV + ' Q.  V_C = V_L = Q ' + TIMES + ' V') }, function (L, R) {
    var MH = [10, 20, 47, 50, 100, 200, 220, 470], UF = [0.1, 0.22, 0.47, 1, 2.2, 4.7, 10, 22], mH, uF, r, f, H, XL, Q;
    function frLines(mH, uF) {
      var H = mH / 1000, LC = H * uF * 1e-6, rt = Math.sqrt(LC), d = 2 * Math.PI * rt;
      return ['Use the rule f_r = 1 ' + DIV + ' (2' + PI + ROOT + '(LC)), with L in henrys and C in farads.', 'Put them in those units: ' + mH + ' mH = ' + num(H) + ' H and ' + num(uF) + ' ' + MU + 'F = ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6} F.',
        'Multiply: LC = ' + num(H) + ' ' + TIMES + ' ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6} = ' + sci(LC, 4) + '.', 'Take the square root: ' + ROOT + '(' + sci(LC, 4) + ') = ' + sig(rt, 5) + '.',
        'Multiply by 2' + PI + ': 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + sig(rt, 5) + ' = ' + sig(d, 5) + '.', 'Turn it over: f_r = 1 ' + DIV + ' ' + sig(d, 5) + ' = ' + num(1 / d, 1) + ' Hz.'];
    }
    if (L === 1) {
      mH = R.pick(MH); uF = R.pick(UF);
      if (R.bool()) return number('A series circuit has L = ' + mH + ' mH and C = ' + num(uF) + ' ' + MU + 'F. Find its resonant frequency.' + dpNote(1), 1 / (2 * Math.PI * Math.sqrt(mH / 1000 * uF * 1e-6)),
        { dp: 1, unit: 'Hz', v: 'fr', g: { L: mH, C: uF } }, frLines(mH, uF));
      r = R.int(2, 50); var Vg = R.pick([5, 10, 12, 20]);
      return number('A series circuit of R = ' + r + ' ' + OHM + ', L = ' + mH + ' mH and C = ' + num(uF) + ' ' + MU + 'F is fed by a ' + Vg + ' V signal generator set to its resonant frequency. Find the current.' + dpNote(2), Vg / r,
        { dp: 2, unit: 'A', v: 'I', g: { V: Vg, R: r } },
        ['At resonance X_L and X_C are equal and cancel, so the circuit is just its resistance.', ohmR(Vg, r, 'I', Vg / r, 2)]);
    }
    if (L === 2) {
      do { f = R.pick([50, 60, 100, 200, 400, 500, 1000, 2000]); mH = R.pick(MH); r = R.int(2, 40); H = mH / 1000; XL = 2 * Math.PI * f * H; Q = XL / r; } while (Q < 1.5 || Q > 150);
      var lines = [mhLine(mH), xlLine(f, H)], said = 'A series RLC circuit resonates at ' + f + ' Hz. Its coil is ' + mH + ' mH and its resistance is ' + r + ' ' + OHM + '.';
      if (R.bool()) return number(said + ' Find its Q factor.' + dpNote(1), Q, { dp: 1, v: 'Q', g: { f: f, L: mH, R: r } },
        lines.concat(['Use the rule Q = X_L ' + DIV + ' R: Q = ' + trim(XL, 3) + ' ' + DIV + ' ' + r + ' = ' + num(Q, 1) + '.']));
      return number(said + ' Find its bandwidth.' + dpNote(1), f / Q, { dp: 1, unit: 'Hz', v: 'bw', g: { f: f, L: mH, R: r } },
        lines.concat(['Use the rule Q = X_L ' + DIV + ' R: Q = ' + trim(XL, 3) + ' ' + DIV + ' ' + r + ' = ' + trim(Q, 4) + '.', 'Use the rule bandwidth = f_r ' + DIV + ' Q: ' + f + ' ' + DIV + ' ' + trim(Q, 4) + ' = ' + num(f / Q, 1) + ' Hz.']));
    }
    if (R.bool()) {
      var V = R.pick([230, 110]); f = R.pick([50, 60]);
      do { mH = R.int(5, 50) * 10; r = R.int(5, 40); H = mH / 1000; XL = 2 * Math.PI * f * H; Q = XL / r; } while (Q < 1.5 || Q > 25);
      return number(an(mH + ' mH') + ' coil with ' + r + ' ' + OHM + ' of resistance is in series with a capacitor chosen to resonate with it at ' + f + ' Hz, across a ' + V + ' V, ' + f + ' Hz supply. Find the voltage across the capacitor.' + dpNote(1), Q * V,
        { dp: 1, unit: 'V', v: 'VC', g: { f: f, L: mH, R: r, V: V } },
        [mhLine(mH), xlLine(f, H), 'Use the rule Q = X_L ' + DIV + ' R: Q = ' + trim(XL, 3) + ' ' + DIV + ' ' + r + ' = ' + trim(Q, 4) + '.', 'Use the rule V_C = Q ' + TIMES + ' V: ' + trim(Q, 4) + ' ' + TIMES + ' ' + V + ' = ' + num(Q * V, 1) + ' V.',
          'That is far more than the supply: at resonance a capacitor can hold a dangerous voltage.']);
    }
    f = R.pick([50, 60, 100, 400, 1000]); mH = R.pick(MH); H = mH / 1000;
    var fp = 4 * Math.PI * Math.PI, bot = fp * f * f * H, Cf = 1 / bot, Cu = Cf * 1e6, dp = Cu < 1 ? 3 : 2;
    return number('What capacitance makes a ' + mH + ' mH coil resonate at ' + f + ' Hz? Give it in ' + MU + 'F.' + dpNote(dp), Cu, { dp: dp, unit: MU + 'F', v: 'C', g: { f: f, L: mH } },
      [mhLine(mH), 'Turn the rule round: C = 1 ' + DIV + ' (4' + PI + '²f_r²L).', 'Work out 4' + PI + '²: 4 ' + TIMES + ' ' + PI + '² = ' + trim(fp, 3) + '.', 'Square the frequency: ' + f + '² = ' + (f * f) + '.',
        'Multiply the bottom: ' + trim(fp, 3) + ' ' + TIMES + ' ' + (f * f) + ' ' + TIMES + ' ' + num(H) + ' = ' + trim(bot, 3) + '.', 'C = 1 ' + DIV + ' ' + trim(bot, 3) + ' = ' + sig(Cf, 5) + ' F.', 'Times 1 000 000 gives ' + num(Cu, dp) + ' ' + MU + 'F.']);
  });
  skill('ee-1ph', 'ee-pfc', 'Power factor correction', { calc: true, hint: formula('Q_C = P ' + TIMES + ' (tan ' + PHI + '_1 ' + MINUS + ' tan ' + PHI + '_2), with cos ' + PHI + ' the power factor.  I = P ' + DIV + ' (V ' + TIMES + ' cos ' + PHI + ').  X_C = V² ' + DIV + ' Q_C.  C = 1 ' + DIV + ' (2' + PI + 'f ' + TIMES + ' X_C)') }, function (L, R) {
    var P = R.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 10]), p1 = R.int(55, 80) / 100, p2 = R.pick([0.9, 0.92, 0.95, 0.98]), V = R.pick([230, 110]);
    var load = R.pick(['A fluorescent lighting load', 'A single-phase motor', 'A workshop\'s single-phase load', 'A welding set']);
    var a1 = dg(Math.acos(p1)), a2 = dg(Math.acos(p2)), t1 = Math.tan(rad(a1)), t2 = Math.tan(rad(a2)), Q = P * (t1 - t2);
    var tans = ['Find ' + PHI + '_1, the angle now: cos^{' + MINUS + '1}(' + num(p1) + ') = ' + trim(a1, 2) + DEG + '.', 'tan ' + trim(a1, 2) + DEG + ' = ' + trim(t1, 4) + '.',
      'Find ' + PHI + '_2, the angle wanted: cos^{' + MINUS + '1}(' + num(p2) + ') = ' + trim(a2, 2) + DEG + '.', 'tan ' + trim(a2, 2) + DEG + ' = ' + trim(t2, 4) + '.'];
    var qLine = function (dp) { return 'Use the rule Q_C = P ' + TIMES + ' (tan ' + PHI + '_1 ' + MINUS + ' tan ' + PHI + '_2): Q_C = ' + num(P) + ' ' + TIMES + ' (' + trim(t1, 4) + ' ' + MINUS + ' ' + trim(t2, 4) + ') = ' + (dp == null ? trim(Q, 4) : num(Q, dp)) + ' kVAr.'; };
    var g = { P: P, p1: p1, p2: p2, V: V };
    if (L === 1) return number(load + ' takes ' + num(P) + ' kW at a power factor of ' + num(p1) + ' lagging from a ' + V + ' V, 50 Hz supply. How many kVAr of capacitors raise its power factor to ' + num(p2) + '?' + dpNote(2), Q,
      { dp: 2, unit: 'kVAr', v: 'Q', g: g }, tans.concat([qLine(2)]));
    if (L === 2) {
      if (V === 110) P = R.pick([0.5, 1, 1.5, 2, 2.5, 3]);
      g.P = P;
      var W = P * 1000, Ib = W / (V * p1), Ia = W / (V * p2), w = R.pick(['before', 'after', 'fall']);
      var kw = 'Turn kW into W. Going down a rung, multiply by 1000: ' + num(P) + ' ' + TIMES + ' 1000 = ' + num(W) + ' W.';
      var iRule = function (pf, I, dp) { return 'Use the rule I = P ' + DIV + ' (V ' + TIMES + ' cos ' + PHI + '), from P = VI cos ' + PHI + ': I = ' + num(W) + ' ' + DIV + ' (' + V + ' ' + TIMES + ' ' + num(pf) + ') = ' + (dp == null ? trim(I, 4) : num(I, dp)) + ' A.'; };
      var said = load + ' takes ' + num(P) + ' kW at a power factor of ' + num(p1) + ' lagging from a ' + V + ' V supply. Capacitors raise its power factor to ' + num(p2) + '.';
      if (w === 'before') return number(said + ' Find the supply current before correction.' + dpNote(2), Ib, { dp: 2, unit: 'A', v: 'Ib', g: g }, [kw, iRule(p1, Ib, 2)]);
      if (w === 'after') return number(said + ' Find the supply current after correction.' + dpNote(2), Ia, { dp: 2, unit: 'A', v: 'Ia', g: g }, [kw, iRule(p2, Ia, 2)]);
      return number(said + ' By how many amps does the supply current fall?' + dpNote(2), Ib - Ia, { dp: 2, unit: 'A', v: 'fall', g: g },
        [kw, 'Before: ' + iRule(p1, Ib).charAt(0).toLowerCase() + iRule(p1, Ib).slice(1), 'After, the same rule: I = ' + num(W) + ' ' + DIV + ' (' + V + ' ' + TIMES + ' ' + num(p2) + ') = ' + trim(Ia, 4) + ' A.',
          'Take one from the other: ' + trim(Ib, 4) + ' ' + MINUS + ' ' + trim(Ia, 4) + ' = ' + num(Ib - Ia, 2) + ' A.']);
    }
    var f = 50, Vc = 230, Qv, Xc, Cf, Cu;
    var cLines = function (Qk) {
      Qv = Qk * 1000; Xc = Vc * Vc / Qv; Cf = 1 / (2 * Math.PI * f * Xc); Cu = Cf * 1e6;
      return ['Turn kVAr into VAr. Going down a rung, multiply by 1000: ' + trim(Qk, 4) + ' ' + TIMES + ' 1000 = ' + trim(Qv, 1) + ' VAr.',
        'Use the rule X_C = V² ' + DIV + ' Q_C: X_C = ' + Vc + '² ' + DIV + ' ' + trim(Qv, 1) + ' = ' + (Vc * Vc) + ' ' + DIV + ' ' + trim(Qv, 1) + ' = ' + trim(Xc, 3) + ' ' + OHM + '.',
        'Use the rule C = 1 ' + DIV + ' (2' + PI + 'f ' + TIMES + ' X_C): C = 1 ' + DIV + ' (2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + trim(Xc, 3) + ') = ' + sig(Cf, 5) + ' F.',
        'Times 1 000 000 gives ' + num(Cu, 1) + ' ' + MU + 'F.'];
    };
    if (R.bool()) {
      var cl = cLines(Q);
      return number(load + ' takes ' + num(P) + ' kW at a power factor of ' + num(p1) + ' lagging from a 230 V, 50 Hz supply. What capacitance, in ' + MU + 'F, raises its power factor to ' + num(p2) + '?' + dpNote(1), Cu,
        { dp: 1, unit: MU + 'F', v: 'C', g: { P: P, p1: p1, p2: p2, V: 230, f: 50 } }, tans.concat([qLine()]).concat(cl));
    }
    f = R.pick([50, 60]);
    var Qk = R.pick([0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5]), cl2 = cLines(Qk);
    return number('A ' + num(Qk) + ' kVAr capacitor is needed across a 230 V, ' + f + ' Hz supply to correct a single-phase load. What capacitance is that, in ' + MU + 'F?' + dpNote(1), Cu,
      { dp: 1, unit: MU + 'F', v: 'Cq', g: { Q: Qk, V: 230, f: f } }, cl2);
  });

  // Module 6: circuit analysis and theorems.
  // Two equations, a·I₁ + s·c·I₂ = E1 and s·c·I₁ + b·I₂ = E2, solved by substitution for I₂.
  function substitute(a, b, c, s, E1, E2, word) {
    var I1 = SUBN[1], I2 = 'I' + SUBN[2], sc = s * c, D = round(a * b - c * c, 6), N = round(a * E2 - sc * E1, 6), y = N / D, l1 = 'I' + I1;
    var top = '(' + num(E1) + (s > 0 ? ' ' + MINUS + ' ' : ' + ') + co(c, I2) + ')';
    var lines = ['From the left ' + word + ': ' + l1 + ' = ' + top + ' ' + DIV + ' ' + num(a) + '.',
      'Put that into the right ' + word + ': ' + (s > 0 ? '' : MINUS) + co(c, '') + top + ' ' + DIV + ' ' + num(a) + ' + ' + co(b, I2) + ' = ' + num(E2) + '.',
      'Multiply every term by ' + num(a) + ': ' + (s > 0 ? '' : MINUS) + co(c, '') + top + ' + ' + co(round(a * b, 6), I2) + ' = ' + num(round(a * E2, 6)) + '.',
      'Multiply out: ' + num(round(sc * E1, 6)) + ' ' + MINUS + ' ' + co(round(c * c, 6), I2) + ' + ' + co(round(a * b, 6), I2) + ' = ' + num(round(a * E2, 6)) + '.',
      'Collect the ' + I2 + ' terms: ' + co(D, I2) + ' = ' + num(round(a * E2, 6)) + (sc * E1 >= 0 ? ' ' + MINUS + ' ' + num(round(sc * E1, 6)) : ' + ' + num(round(-sc * E1, 6))) + ' = ' + num(N) + '.'];
    return { y: y, x: (E1 - sc * y) / a, lines: lines, divide: function (dp) { return 'Divide: ' + I2 + ' = ' + num(N) + ' ' + DIV + ' ' + num(D) + ' = ' + (dp == null ? trim(y, 4) : num(y, dp)) + ' A.'; },
      back: function (dp) { return 'Put ' + I2 + ' back into the left ' + word + ': ' + l1 + ' = (' + num(E1) + (s > 0 ? ' ' + MINUS + ' ' : ' + ') + num(c) + ' ' + TIMES + ' ' + br(y, 4) + ') ' + DIV + ' ' + num(a) + ' = ' + (dp == null ? trim((E1 - sc * y) / a, 4) : num((E1 - sc * y) / a, dp)) + ' A.'; } };
  }
  skill('ee-thm', 'ee-twoloop', 'Two sources: Kirchhoff on two loops', { calc: true, keys: [MINUS], hint: rule('Current law: the load carries I₁ + I₂. Voltage law round each loop: the source equals the drops. Then solve the two equations by substitution.') }, function (L, R) {
    var R1, R2, R3, E1, E2, a, b, c, ask, I1, I2, sol, lead, say = '';
    var I1n = 'I' + SUBN[1], I2n = 'I' + SUBN[2];
    if (L === 1) {
      R1 = R.int(1, 6); R2 = R.int(1, 6); R3 = R.int(1, 6); I1 = R.int(1, 4); I2 = R.int(1, 4);
      a = R1 + R3; b = R2 + R3; c = R3; E1 = a * I1 + c * I2; E2 = c * I1 + b * I2; ask = 'I2';
    } else if (L === 2) {
      do {
        E1 = R.pick([6, 9, 12, 24, 48]); E2 = R.pick([6, 9, 12, 24, 48]); R1 = R.int(1, 12); R2 = R.int(1, 12); R3 = R.int(1, 12);
        a = R1 + R3; b = R2 + R3; c = R3; I2 = (a * E2 - c * E1) / (a * b - c * c); I1 = (E1 - c * I2) / a;
      } while (I1 < 0.05 || I2 < 0.05);
      ask = R.pick(['I1', 'I2', 'I3']);
    } else {
      var sys = R.pick([[12, [13.5, 13.8, 14, 14.4], 1], [24, [27, 27.6, 28, 28.8], 2]]);
      E2 = sys[0]; E1 = R.pick(sys[1]); R1 = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]); R2 = R.pick([0.05, 0.1, 0.15, 0.2]); R3 = R.pick([1, 1.5, 2, 3, 4, 6, 8]) * sys[2];
      a = round(R1 + R3, 6); b = round(R2 + R3, 6); c = R3; ask = R.pick(['I2', 'I1']);
    }
    sol = substitute(a, b, c, 1, E1, E2, 'loop');
    var who = { I1: I1n + ', the current from ' + (L === 3 ? 'the charger' : 'source 1'), I2: I2n + ', the current from ' + (L === 3 ? 'the battery' : 'source 2'), I3: 'the current in the load' }[ask];
    if (L === 3) {
      lead = 'A ' + num(E1) + ' V charger, with ' + num(R1) + ' ' + OHM + ' in its leads, and a ' + E2 + ' V battery, with ' + num(R2) + ' ' + OHM + ' internal resistance, both feed ' + an(num(R3) + ' ' + OHM, true) + ' load in parallel.';
      say = ask === 'I2' ? ' Find the battery current ' + I2n + ', positive if the battery feeds the load and negative if it is being charged.' : ' Find the charger current ' + I1n + '.';
    } else {
      lead = 'Two sources feed one load. Source 1, ' + E1 + ' V, feeds the top wire through R_1 = ' + R1 + ' ' + OHM + '; source 2, ' + E2 + ' V, through R_2 = ' + R2 + ' ' + OHM + '. The load R_3 = ' + R3 + ' ' + OHM + ' joins the top wire to the bottom wire, where both sources have their negative sides.';
      say = ' Find ' + who + '.';
    }
    var lines = ['Name the currents: ' + I1n + ' from ' + (L === 3 ? 'the charger' : 'source 1') + ' and ' + I2n + ' from ' + (L === 3 ? 'the battery' : 'source 2') + '. By the current law, the load carries ' + I1n + ' + ' + I2n + '.',
      'Voltage law round the left loop: ' + num(E1) + ' = ' + co(R1, I1n) + ' + ' + co(R3, '') + '(' + I1n + ' + ' + I2n + ').', 'Collect the terms: ' + num(E1) + ' = ' + co(a, I1n) + ' + ' + co(c, I2n) + '.',
      'Voltage law round the right loop: ' + num(E2) + ' = ' + co(R2, I2n) + ' + ' + co(R3, '') + '(' + I1n + ' + ' + I2n + ').', 'Collect the terms: ' + num(E2) + ' = ' + co(c, I1n) + ' + ' + co(b, I2n) + '.'].concat(sol.lines);
    var g = { E1: E1, E2: E2, R1: R1, R2: R2, R3: R3, ask: ask }, dp = L === 1 ? null : 2;
    if (ask === 'I2') {
      lines.push(sol.divide(dp));
      if (L === 3) lines.push(sol.y < 0 ? 'The minus sign says the current flows into the battery: it is being charged.' : 'Positive, so the battery is helping the charger feed the load.');
      return number(lead + say + (dp ? dpNote(dp) : ''), sol.y, { dp: dp, unit: 'A', v: 'loop', g: g }, lines);
    }
    lines.push(sol.divide());
    if (ask === 'I1') { lines.push(sol.back(2)); return number(lead + say + dpNote(2), sol.x, { dp: 2, unit: 'A', v: 'loop', g: g }, lines); }
    lines.push(sol.back());
    lines.push('The load carries ' + I1n + ' + ' + I2n + ' = ' + trim(sol.x, 4) + ' + ' + br(round(sol.y, 4)) + ' = ' + num(sol.x + sol.y, 2) + ' A.');
    return number(lead + say + dpNote(2), sol.x + sol.y, { dp: 2, unit: 'A', v: 'loop', g: g }, lines);
  });
  skill('ee-thm', 'ee-mesh', 'Mesh analysis', { calc: true, hint: rule('Give each window a mesh current, both clockwise. A resistor the two share carries their difference. Voltage law round each mesh, then solve the two equations by substitution.') }, function (L, R) {
    var R1, R2, R3, E1, E2, a, b, c, I1, I2, ask, sol;
    var I1n = 'I' + SUBN[1], I2n = 'I' + SUBN[2];
    if (L === 1) {
      do { R1 = R.int(1, 6); R2 = R.int(1, 6); R3 = R.int(1, 6); I1 = R.int(1, 5); I2 = R.int(1, 5); a = R1 + R3; b = R2 + R3; c = R3; E1 = a * I1 - c * I2; E2 = b * I2 - c * I1; } while (E1 < 1 || E2 < 1);
      ask = 'I2';
    } else {
      do { E1 = R.pick([6, 9, 12, 24, 48]); E2 = R.pick([3, 5, 6, 9, 12, 24]); R1 = R.int(1, 15); R2 = R.int(1, 15); R3 = R.int(1, 15); a = R1 + R3; b = R2 + R3; c = R3; I2 = (a * E2 + c * E1) / (a * b - c * c); I1 = (E1 + c * I2) / a; } while (Math.abs(I1 - I2) < 0.05);
      ask = L === 2 ? 'I1' : 'I3';
    }
    sol = substitute(a, b, c, -1, E1, E2, 'mesh');
    var lead = 'Two windows of a network share R_3 = ' + R3 + ' ' + OHM + '. The left window has a ' + E1 + ' V source and R_1 = ' + R1 + ' ' + OHM + '; the right window has a ' + E2 + ' V source and R_2 = ' + R2 + ' ' + OHM + '. Each source drives current clockwise round its own window.';
    var lines = ['Give each window a mesh current, both clockwise: ' + I1n + ' on the left and ' + I2n + ' on the right. R_3 carries both, so it carries ' + I1n + ' ' + MINUS + ' ' + I2n + ' downwards.',
      'Voltage law round the left mesh: ' + E1 + ' = ' + co(R1, I1n) + ' + ' + co(R3, '') + '(' + I1n + ' ' + MINUS + ' ' + I2n + ').', 'Collect the terms: ' + E1 + ' = ' + co(a, I1n) + ' ' + MINUS + ' ' + co(c, I2n) + '.',
      'Voltage law round the right mesh: ' + E2 + ' = ' + co(R2, I2n) + ' + ' + co(R3, '') + '(' + I2n + ' ' + MINUS + ' ' + I1n + ').', 'Collect the terms: ' + E2 + ' = ' + MINUS + co(c, I1n) + ' + ' + co(b, I2n) + '.'].concat(sol.lines);
    var g = { E1: E1, E2: E2, R1: R1, R2: R2, R3: R3, ask: ask };
    if (ask === 'I2') { lines.push(sol.divide(null)); return number(lead + ' Find the right mesh current, ' + I2n + '.', sol.y, { unit: 'A', v: 'mesh', g: g }, lines); }
    lines.push(sol.divide());
    if (ask === 'I1') { lines.push(sol.back(2)); return number(lead + ' Find the left mesh current, ' + I1n + '.' + dpNote(2), sol.x, { dp: 2, unit: 'A', v: 'mesh', g: g }, lines); }
    lines.push(sol.back());
    var d = sol.x - sol.y;
    lines.push('R_3 carries ' + I1n + ' ' + MINUS + ' ' + I2n + ' = ' + trim(sol.x, 4) + ' ' + MINUS + ' ' + trim(sol.y, 4) + ' = ' + num(d, 2) + ' A' + (d < 0 ? '. The minus sign says it flows upwards: ' + num(-d, 2) + ' A.' : ', downwards.'));
    return number(lead + ' Find the size of the current in R_3.' + dpNote(2), Math.abs(d), { dp: 2, unit: 'A', v: 'mesh', g: g }, lines);
  });
  skill('ee-thm', 'ee-nodal', 'Nodal analysis', { calc: true, hint: rule('Call the bottom wire 0 V and the node V. Each current is its difference in voltage ' + DIV + ' R, or times its conductance G = 1 ' + DIV + ' R. The currents in add up to the currents out.') }, function (L, R) {
    var RS = [1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50], R1, R2, R3, E1, E2, G1, G2, G3, V;
    var gl = function (list) { return 'Turn each resistance into a conductance, G = 1 ' + DIV + ' R: ' + andList(list.map(function (r, i) { return 'G_' + (i + 1) + ' = 1 ' + DIV + ' ' + r + ' = ' + num(1 / r) + ' S'; })) + '.'; };
    var first = 'Take the bottom wire as 0 V and call the node V.';
    if (L === 1) {
      E1 = R.pick([6, 9, 12, 15, 20, 24, 48]); R1 = R.pick(RS); R2 = R.pick(RS); R3 = R.pick(RS); G1 = 1 / R1; G2 = 1 / R2; G3 = 1 / R3;
      V = G1 * E1 / (G1 + G2 + G3);
      return number('A ' + E1 + ' V source feeds a node through R_1 = ' + R1 + ' ' + OHM + '. Two loads, R_2 = ' + R2 + ' ' + OHM + ' and R_3 = ' + R3 + ' ' + OHM + ', run from the node to the 0 V wire. Find the node voltage V.' + dpNote(2), V,
        { dp: 2, unit: 'V', v: 'V', g: { E1: E1, E2: 0, R1: R1, R2: R2, R3: R3, two: false } },
        [first, gl([R1, R2, R3]), 'Current law at the node: the current in through R_1 equals the current out through R_2 and R_3, each its difference in voltage times its G.',
          co(G1, '') + '(' + E1 + ' ' + MINUS + ' V) = ' + co(G2, 'V') + ' + ' + co(G3, 'V') + '.', 'Multiply out: ' + num(G1 * E1) + ' ' + MINUS + ' ' + co(G1, 'V') + ' = ' + co(G2, 'V') + ' + ' + co(G3, 'V') + '.',
          'Collect the V terms on one side: ' + num(G1 * E1) + ' = (' + plus([G1, G2, G3]) + ')V = ' + co(G1 + G2 + G3, 'V') + '.', 'Divide: V = ' + num(G1 * E1) + ' ' + DIV + ' ' + num(round(G1 + G2 + G3, 6)) + ' = ' + num(V, 2) + ' V.']);
    }
    do { E1 = R.pick([12, 15, 20, 24, 48]); E2 = R.pick([5, 6, 9, 10, 12, 15]); } while (E2 >= E1);
    R1 = R.pick(RS); R2 = R.pick(RS); R3 = R.pick(RS); G1 = 1 / R1; G2 = 1 / R2; G3 = 1 / R3;
    var top = round(G1 * E1 + G2 * E2, 6), Gs = round(G1 + G2 + G3, 6); V = top / Gs;
    var lead = 'Two sources feed a node: ' + E1 + ' V through R_1 = ' + R1 + ' ' + OHM + ', and ' + E2 + ' V through R_2 = ' + R2 + ' ' + OHM + '. A load R_3 = ' + R3 + ' ' + OHM + ' runs from the node to the 0 V wire.';
    var g = { E1: E1, E2: E2, R1: R1, R2: R2, R3: R3, two: true };
    var lines = [first, gl([R1, R2, R3]), 'Current law at the node: the currents in through R_1 and R_2 equal the current out through R_3, each its difference in voltage times its G.',
      co(G1, '') + '(' + E1 + ' ' + MINUS + ' V) + ' + co(G2, '') + '(' + E2 + ' ' + MINUS + ' V) = ' + co(G3, 'V') + '.',
      'Multiply out: ' + num(G1 * E1) + ' ' + MINUS + ' ' + co(G1, 'V') + ' + ' + num(G2 * E2) + ' ' + MINUS + ' ' + co(G2, 'V') + ' = ' + co(G3, 'V') + '.',
      'Collect the V terms on one side: ' + num(G1 * E1) + ' + ' + num(G2 * E2) + ' = (' + plus([G1, G2, G3]) + ')V, so ' + num(top) + ' = ' + co(Gs, 'V') + '.'];
    if (L === 2) return number(lead + ' Find the node voltage V.' + dpNote(2), V, { dp: 2, unit: 'V', v: 'V', g: g }, lines.concat(['Divide: V = ' + num(top) + ' ' + DIV + ' ' + num(Gs) + ' = ' + num(V, 2) + ' V.']));
    lines.push('Divide: V = ' + num(top) + ' ' + DIV + ' ' + num(Gs) + ' = ' + trim(V, 4) + ' V.');
    if (R.bool()) {
      g.ask = 'I1';
      return number(lead + ' Find the current from the ' + E1 + ' V source.' + dpNote(2), (E1 - V) / R1, { dp: 2, unit: 'A', v: 'I1', g: g },
        lines.concat(['Its current is its difference in voltage ' + DIV + ' R_1: I_1 = (' + E1 + ' ' + MINUS + ' ' + trim(V, 4) + ') ' + DIV + ' ' + R1 + ' = ' + num((E1 - V) / R1, 2) + ' A.']));
    }
    g.ask = 'I3';
    return number(lead + ' Find the current in the load.' + dpNote(2), V / R3, { dp: 2, unit: 'A', v: 'I3', g: g }, lines.concat([ohmR(V, R3, 'I_3', V / R3, 2)]));
  });
  skill('ee-thm', 'ee-superpos', 'Superposition', { calc: true, hint: rule('One source at a time: kill the other (an ideal voltage source becomes a plain wire), find its share, then add the shares, or take one from the other where they push opposite ways.') }, function (L, R) {
    var E1 = R.pick([6, 9, 12, 24, 48]), E2 = R.pick([6, 9, 12, 24, 48]), R1 = R.int(1, 12), R2 = R.int(1, 12), R3 = R.int(1, 12), opp = L === 3;
    var E = [0, E1, E2], RR = [0, R1, R2];
    function share(k, dp) {
      var o = 3 - k, p = RR[o] * R3 / (RR[o] + R3), Vp = E[k] * p / (RR[k] + p), I = Vp / R3;
      return { I: I, lines: ['Kill source ' + o + ': an ideal voltage source becomes a plain wire, so R_' + o + ' sits in parallel with R_3.',
        'Product over sum for R_' + o + ' and R_3: ' + RR[o] + ' ' + TIMES + ' ' + R3 + ' ' + DIV + ' (' + RR[o] + ' + ' + R3 + ') = ' + trim(p, 4) + ' ' + OHM + '.',
        'Use the voltage divider rule: the pair gets ' + E[k] + ' ' + TIMES + ' ' + trim(p, 4) + ' ' + DIV + ' (' + RR[k] + ' + ' + trim(p, 4) + ') = ' + trim(Vp, 4) + ' V.',
        'Cover I in the triangle. V sits over R, so divide: source ' + k + '\'s share in R_3 is ' + trim(Vp, 4) + ' ' + DIV + ' ' + R3 + ' = ' + (dp == null ? trim(I, 4) : num(I, dp)) + ' A.'] };
    }
    var lead = 'Source 1, ' + E1 + ' V, feeds the top wire through R_1 = ' + R1 + ' ' + OHM + ', and source 2, ' + E2 + ' V, through R_2 = ' + R2 + ' ' + OHM + '. The load R_3 = ' + R3 + ' ' + OHM + ' joins the top wire to the bottom wire.' +
      (opp ? ' Source 2 is connected the other way round, its positive side on the bottom wire.' : ' Both sources have their negative sides on the bottom wire.');
    var g = { E1: E1, E2: E2, R1: R1, R2: R2, R3: R3, opp: opp };
    if (L === 1) {
      var k = R.int(1, 2), s = share(k, 2);
      g.only = k;
      return number(lead + ' Using superposition, find the current in R_3 due to source ' + k + ' alone.' + dpNote(2), s.I, { dp: 2, unit: 'A', v: 'share', g: g }, s.lines);
    }
    var s1 = share(1), s2 = share(2);
    if (!opp) return number(lead + ' Using superposition, find the current in R_3.' + dpNote(2), s1.I + s2.I, { dp: 2, unit: 'A', v: 'total', g: g },
      s1.lines.concat(s2.lines, ['Both push the same way through R_3, so add the shares: ' + trim(s1.I, 4) + ' + ' + trim(s2.I, 4) + ' = ' + num(s1.I + s2.I, 2) + ' A.']));
    var big = s1.I >= s2.I ? 1 : 2, d = Math.abs(s1.I - s2.I);
    return number(lead + ' Using superposition, find the size of the current in R_3.' + dpNote(2), d, { dp: 2, unit: 'A', v: 'total', g: g },
      s1.lines.concat(s2.lines, ['They push opposite ways through R_3, so take the smaller share from the larger: ' + trim(Math.max(s1.I, s2.I), 4) + ' ' + MINUS + ' ' + trim(Math.min(s1.I, s2.I), 4) + ' = ' + num(d, 2) + ' A, the way source ' + big + ' pushes.']));
  });
  skill('ee-thm', 'ee-thevenin', 'Thevenin and Norton', { calc: true, hint: rule('V_th is the voltage at the open terminals. R_th is the resistance looking in, with each source killed (a voltage source becomes a plain wire). The load current is V_th ' + DIV + ' (R_th + R_L). The Norton current is I_N = V_th ' + DIV + ' R_th.') }, function (L, R) {
    var E = R.pick([6, 9, 12, 24, 48]), R1 = R.int(1, 30), R2 = R.int(1, 30), R3 = L === 3 ? R.int(1, 20) : 0, RL = R.int(2, 50);
    var Vth = E * R2 / (R1 + R2), p = R1 * R2 / (R1 + R2), Rth = p + R3;
    var lead = 'A ' + E + ' V source feeds R_1 = ' + R1 + ' ' + OHM + ' in series, and R_2 = ' + R2 + ' ' + OHM + ' sits across ' + (R3 ? 'it. R_3 = ' + R3 + ' ' + OHM + ' runs from the top of R_2 to the output terminal.' : 'the two output terminals.');
    var vLines = function (dp) {
      return [R3 ? 'With the terminals open, no current flows in R_3, so it drops nothing: V_th is the voltage across R_2.' : 'With the terminals open, no current leaves, so V_th is the voltage across R_2.',
        'Use the voltage divider rule: V_th = ' + E + ' ' + TIMES + ' ' + R2 + ' ' + DIV + ' (' + R1 + ' + ' + R2 + ') = ' + (dp == null ? trim(Vth, 4) : num(Vth, dp)) + ' V.'];
    };
    var rLines = function (dp) {
      var l = ['Kill the source: it becomes a plain wire, so looking in from the terminals, R_1 and R_2 are in parallel.', 'Product over sum: ' + (R3 ? 'the pair is ' : 'R_th = ') + R1 + ' ' + TIMES + ' ' + R2 + ' ' + DIV + ' (' + R1 + ' + ' + R2 + ') = ' + (dp == null || R3 ? trim(p, 4) : num(p, dp)) + ' ' + OHM + '.'];
      if (R3) l.push('R_3 is in series on the way out: R_th = ' + trim(p, 4) + ' + ' + R3 + ' = ' + (dp == null ? trim(Rth, 4) : num(Rth, dp)) + ' ' + OHM + '.');
      return l;
    };
    var g = { E: E, R1: R1, R2: R2, R3: R3, RL: RL };
    if (L === 1) {
      if (R.bool()) return number(lead + ' Find the Thevenin voltage V_th at the terminals.' + dpNote(2), Vth, { dp: 2, unit: 'V', v: 'Vth', g: g }, vLines(2));
      return number(lead + ' Find the Thevenin resistance R_th seen from the terminals.' + dpNote(2), Rth, { dp: 2, unit: OHM, v: 'Rth', g: g }, rLines(2));
    }
    var IL = Vth / (Rth + RL), IN = Vth / Rth, w = L === 2 ? R.pick(['IL', 'IN']) : R.pick(['IL', 'IN', 'VL']);
    var base = vLines().concat(rLines());
    var load = function (dp) {
      return ['The load sees V_th in series with R_th: R_th + R_L = ' + trim(Rth, 4) + ' + ' + RL + ' = ' + trim(Rth + RL, 4) + ' ' + OHM + '.',
        'Cover I in the triangle. V_th sits over the total resistance, so divide: I_L = ' + trim(Vth, 4) + ' ' + DIV + ' ' + trim(Rth + RL, 4) + ' = ' + (dp == null ? trim(IL, 4) : num(IL, dp)) + ' A.'];
    };
    if (w === 'IL') return number(lead + ' ' + an(RL + ' ' + OHM) + ' load is connected to the terminals. Using Thevenin, find the load current.' + dpNote(2), IL, { dp: 2, unit: 'A', v: 'IL', g: g }, base.concat(load(2)));
    if (w === 'IN') return number(lead + ' Find the Norton current I_N of the network.' + dpNote(2), IN, { dp: 2, unit: 'A', v: 'IN', g: g },
      base.concat(['Cover I in the triangle. V_th sits over R_th, so divide: I_N = ' + trim(Vth, 4) + ' ' + DIV + ' ' + trim(Rth, 4) + ' = ' + num(IN, 2) + ' A.']));
    return number(lead + ' ' + an(RL + ' ' + OHM) + ' load is connected to the terminals. Using Thevenin, find the voltage across the load.' + dpNote(2), IL * RL, { dp: 2, unit: 'V', v: 'VL', g: g },
      base.concat(load(), ['Cover V in the triangle. I and R sit side by side, so multiply: V_L = ' + trim(IL, 4) + ' ' + TIMES + ' ' + RL + ' = ' + num(IL * RL, 2) + ' V.']));
  });
  skill('ee-thm', 'ee-ydelta', 'Star-delta transformation', { calc: true, hint: rule('Delta to star: each star arm = the two delta resistors beside it multiplied, ' + DIV + ' the sum of all three. Star to delta: each delta side = the star arms multiplied in pairs and added, ' + DIV + ' the arm opposite it.') }, function (L, R) {
    var E12 = [1, 1.5, 2.2, 3.3, 4.7, 6.8, 10], unit, ab, bc, ca, ra, rb, rc;
    var BESIDE = { A: ['AB', 'CA'], B: ['AB', 'BC'], C: ['BC', 'CA'] }, OPP = { AB: 'C', BC: 'A', CA: 'B' };
    function toStar(dp) {
      var d = { AB: ab, BC: bc, CA: ca }, X = R.pick(['A', 'B', 'C']), s1 = BESIDE[X][0], s2 = BESIDE[X][1], S = round(ab + bc + ca, 6), Pd = round(d[s1] * d[s2], 6), v = Pd / S;
      return number('Three resistors in delta have R_AB = ' + num(ab) + unit + ', R_BC = ' + num(bc) + unit + ' and R_CA = ' + num(ca) + unit + '. Turn them into a star: find the arm R_' + X + '.' + dpNote(dp), v,
        { dp: dp, unit: unit.trim(), v: 'star', g: { ab: ab, bc: bc, ca: ca, X: X } },
        ['The star arm at ' + X + ' sits between R_' + s1 + ' and R_' + s2 + ', the two delta resistors that meet at ' + X + '.', 'Add all three: ' + plus([ab, bc, ca]) + ' = ' + num(S) + unit + '.',
          'Multiply the two beside ' + X + ': ' + num(d[s1]) + ' ' + TIMES + ' ' + num(d[s2]) + ' = ' + num(Pd) + '.', 'Divide by the sum: R_' + X + ' = ' + num(Pd) + ' ' + DIV + ' ' + num(S) + ' = ' + num(v, dp) + unit + '.']);
    }
    function toDelta(dp) {
      var side = R.pick(['AB', 'BC', 'CA']), arm = { A: ra, B: rb, C: rc }, o = OPP[side], p1 = round(ra * rb, 6), p2 = round(rb * rc, 6), p3 = round(rc * ra, 6), N = round(p1 + p2 + p3, 6), v = N / arm[o];
      return number('Three resistors in star have arms R_A = ' + num(ra) + unit + ', R_B = ' + num(rb) + unit + ' and R_C = ' + num(rc) + unit + '. Turn them into a delta: find R_' + side + '.' + dpNote(dp), v,
        { dp: dp, unit: unit.trim(), v: 'delta', g: { ra: ra, rb: rb, rc: rc, side: side } },
        ['Multiply the star arms in pairs and add: ' + num(ra) + ' ' + TIMES + ' ' + num(rb) + ' + ' + num(rb) + ' ' + TIMES + ' ' + num(rc) + ' + ' + num(rc) + ' ' + TIMES + ' ' + num(ra) + ' = ' + plus([p1, p2, p3]) + ' = ' + num(N) + '.',
          'R_' + side + ' sits opposite R_' + o + ', the arm that touches neither ' + side.charAt(0) + ' nor ' + side.charAt(1) + '.', 'Divide by it: R_' + side + ' = ' + num(N) + ' ' + DIV + ' ' + num(arm[o]) + ' = ' + num(v, dp) + unit + '.']);
    }
    unit = ' ' + OHM;
    if (L === 1) {
      if (R.bool()) { ab = bc = ca = R.int(1, 30) * 3; return toStar(2); }
      ab = R.int(2, 30); bc = R.int(2, 30); ca = R.int(2, 30); return toStar(2);
    }
    if (L === 2) {
      if (R.bool()) { unit = ' k' + OHM; ab = R.pick(E12); bc = R.pick(E12); ca = R.pick(E12); return toStar(3); }
      ra = R.int(2, 30); rb = R.int(2, 30); rc = R.int(2, 30); return toDelta(2);
    }
    unit = ' k' + OHM;
    if (R.bool()) { ra = R.pick(E12); rb = R.pick(E12); rc = R.pick(E12); return toDelta(2); }
    ab = R.pick(E12) * 10; bc = R.pick(E12) * 10; ca = R.pick(E12) * 10; unit = ' ' + OHM; return toStar(2);
  });
  skill('ee-thm', 'ee-jz', 'Impedance with j: rectangular and polar', { calc: true, keys: [MINUS], hint: formula('Z = R + jX: R along the flat, X up the upright (' + MINUS + 'j points down).  |Z| = ' + ROOT + '(R² + X²).  ' + PHI + ' = tan^{' + MINUS + '1}(X ' + DIV + ' R).  In series, add the R parts and the X parts') }, function (L, R) {
    var r, x, z, phi;
    var zs = function (r, x) { return num(r) + (x < 0 ? ' ' + MINUS + ' j' : ' + j') + num(Math.abs(x)) + ' ' + OHM; };
    var read = function (r, x) { return 'Read it: ' + num(r) + ' ' + OHM + ' of resistance along the flat, and ' + num(Math.abs(x)) + ' ' + OHM + ' of ' + (x < 0 ? 'capacitive reactance, drawn down from the flat.' : 'reactance up the upright.'); };
    var toa = 'SOH CAH TOA: X is opposite the angle and R is next to it, so cover T in TOA: tan ' + PHI + ' = X ' + DIV + ' R.';
    if (L === 1) {
      var t = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [20, 21, 29]]), k = R.int(1, 5), flip = R.bool();
      r = t[flip ? 1 : 0] * k; x = t[flip ? 0 : 1] * k; z = t[2] * k; phi = dg(Math.atan(x / r));
      if (R.bool()) return number('A coil has an impedance of Z = ' + zs(r, x) + '. Find its size, |Z|.', z, { unit: OHM, v: 'Z', g: { r: r, x: x } },
        [read(r, x), '|Z| is the slope of that triangle: |Z| = ' + ROOT + '(' + r + '² + ' + x + '²) = ' + ROOT + (r * r + x * x) + ' = ' + z + ' ' + OHM + '.']);
      return number('A coil has an impedance of Z = ' + zs(r, x) + '. Find its angle in degrees.' + dpNote(1), phi, { dp: 1, unit: DEG, v: 'phi', g: { r: r, x: x } },
        [read(r, x), toa, PHI + ' = tan^{' + MINUS + '1}(' + x + ' ' + DIV + ' ' + r + ') = ' + num(phi, 1) + DEG + '.']);
    }
    if (L === 2) {
      do { r = R.int(2, 80); x = R.int(2, 80) * R.sign(); z = Math.hypot(r, x); } while (z === Math.round(z));
      phi = dg(Math.atan(x / r));
      if (R.bool()) return number('Write Z = ' + zs(r, x) + ' in polar form. Find its size, |Z|.' + dpNote(2), z, { dp: 2, unit: OHM, v: 'Z', g: { r: r, x: x } },
        [read(r, x), '|Z| = ' + ROOT + '(' + r + '² + ' + Math.abs(x) + '²) = ' + ROOT + (r * r + x * x) + ' = ' + num(z, 2) + ' ' + OHM + '.']);
      return number('Write Z = ' + zs(r, x) + ' in polar form. Find its angle in degrees, negative below the flat.' + dpNote(1), phi, { dp: 1, unit: DEG, v: 'phi', g: { r: r, x: x } },
        [read(r, x), toa, PHI + ' = tan^{' + MINUS + '1}(' + br(x) + ' ' + DIV + ' ' + r + ') = ' + num(phi, 1) + DEG + '.' + (x < 0 ? ' Below the flat, so negative.' : '')]);
    }
    var r1, x1, r2, x2;
    do { r1 = R.int(2, 40); x1 = R.int(5, 80); r2 = R.int(2, 40); x2 = R.int(5, 80); } while (x1 === x2);
    r = r1 + r2; x = x1 - x2; z = Math.hypot(r, x); phi = dg(Math.atan(x / r));
    var lead = 'A coil of Z_1 = ' + zs(r1, x1) + ' is in series with Z_2 = ' + zs(r2, -x2) + '.', g = { r1: r1, x1: x1, r2: r2, x2: -x2 };
    var add = ['In series the impedances add: the flat parts together, and the upright parts together.', 'Flat parts: ' + r1 + ' + ' + r2 + ' = ' + r + ' ' + OHM + '.',
      'Upright parts: ' + x1 + ' + (' + MINUS + x2 + ') = ' + num(x) + ' ' + OHM + ', so Z = ' + zs(r, x) + '.'];
    var w = R.pick(['Z', 'phi', 'I']);
    if (w === 'Z') return number(lead + ' Find the size of the total impedance, |Z|.' + dpNote(2), z, { dp: 2, unit: OHM, v: 'sZ', g: g }, add.concat(['|Z| = ' + ROOT + '(' + r + '² + ' + Math.abs(x) + '²) = ' + num(z, 2) + ' ' + OHM + '.']));
    if (w === 'phi') return number(lead + ' Find the angle of the total impedance in degrees, negative below the flat.' + dpNote(1), phi, { dp: 1, unit: DEG, v: 'sphi', g: g },
      add.concat([toa, PHI + ' = tan^{' + MINUS + '1}(' + br(x) + ' ' + DIV + ' ' + r + ') = ' + num(phi, 1) + DEG + '.']));
    var V = R.pick([230, 110]);
    g.V = V;
    return number(lead + ' The pair sits across a ' + V + ' V supply. Find the current.' + dpNote(2), V / z, { dp: 2, unit: 'A', v: 'sI', g: g },
      add.concat(['|Z| = ' + ROOT + '(' + r + '² + ' + Math.abs(x) + '²) = ' + trim(z, 4) + ' ' + OHM + '.', 'Cover I in the triangle, with |Z| in R\'s place. V sits over |Z|, so divide: I = ' + V + ' ' + DIV + ' ' + trim(z, 4) + ' = ' + num(V / z, 2) + ' A.']));
  });
  skill('ee-thm', 'ee-damping', 'Damping in a series RLC circuit', { calc: true, hint: formula('ζ = (R ' + DIV + ' 2) ' + TIMES + ' ' + ROOT + '(C ' + DIV + ' L), with L in H and C in F.  ζ < 1 rings (underdamped), ζ = 1 is critical, ζ > 1 creeps (overdamped).  Critical resistance = 2' + ROOT + '(L ' + DIV + ' C)') }, function (L, R) {
    var MH = [10, 20, 40, 50, 100, 200, 250, 400, 500, 1000], UF = [0.1, 0.25, 0.4, 1, 2.5, 4, 10, 25, 40, 100], mH, uF, r, H, C, z;
    var units = function (mH, uF) { return 'Put them in henrys and farads: L = ' + num(mH / 1000) + ' H and C = ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6} F.'; };
    var word = function (z) { var v = round(z, 2); return v < 1 ? 'ζ is less than 1, so the circuit rings: it is underdamped.' : v > 1 ? 'ζ is more than 1, so it creeps up without ringing: it is overdamped.' : 'ζ is 1: critically damped, the fastest settling with no overshoot.'; };
    function zeta() {
      H = mH / 1000; C = uF * 1e-6; var q = C / H, rt = Math.sqrt(q); z = r / 2 * rt;
      return number('A series circuit has R = ' + r + ' ' + OHM + ', L = ' + mH + ' mH and C = ' + num(uF) + ' ' + MU + 'F. Find its damping ratio ζ.' + dpNote(2), z, { dp: 2, v: 'z', g: { R: r, L: mH, C: uF } },
        ['Use the rule ζ = (R ' + DIV + ' 2) ' + TIMES + ' ' + ROOT + '(C ' + DIV + ' L).', units(mH, uF), 'Divide: C ' + DIV + ' L = ' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6} ' + DIV + ' ' + num(H) + ' = ' + sci(q, 4) + '.',
          'Take the square root: ' + ROOT + '(' + sci(q, 4) + ') = ' + sig(rt, 5) + '.', 'Halve R: ' + r + ' ' + DIV + ' 2 = ' + num(r / 2) + '.', 'Multiply: ζ = ' + num(r / 2) + ' ' + TIMES + ' ' + sig(rt, 5) + ' = ' + num(z, 2) + '.', word(z)]);
    }
    function crit(lUnit, cUnit, lv, cv, lE, cE) {
      var Hh = lv * Math.pow(10, lE), Cc = cv * Math.pow(10, cE), q = Hh / Cc, rt = Math.sqrt(q), Rc = 2 * rt;
      return number('A series RLC circuit has L = ' + num(lv) + ' ' + lUnit + ' and C = ' + num(cv) + ' ' + cUnit + '. What resistance damps it critically?' + dpNote(1), Rc, { dp: 1, unit: OHM, v: 'Rc', g: { L: Hh, C: Cc } },
        ['Use the rule R = 2' + ROOT + '(L ' + DIV + ' C).', 'Put them in henrys and farads: L = ' + (lE === -3 ? num(Hh) : num(lv) + ' ' + TIMES + ' 10^{' + MINUS + (-lE) + '}') + ' H and C = ' + num(cv) + ' ' + TIMES + ' 10^{' + MINUS + (-cE) + '} F.',
          'Divide: L ' + DIV + ' C = ' + trim(q, 3) + '.', 'Take the square root: ' + ROOT + trim(q, 3) + ' = ' + trim(rt, 4) + '.', 'Double it: R = 2 ' + TIMES + ' ' + trim(rt, 4) + ' = ' + num(Rc, 1) + ' ' + OHM + '.']);
    }
    if (L === 1) {
      do { mH = R.pick(MH); uF = R.pick(UF); r = R.int(2, 200); z = r / 2 * Math.sqrt(uF * 1e-6 / (mH / 1000)); } while (z < 0.05 || z > 5);
      return zeta();
    }
    if (L === 2) {
      if (R.bool()) { mH = R.pick(MH); uF = R.pick(UF); return crit('mH', MU + 'F', mH, uF, -3, -6); }
      do { mH = R.pick(MH); uF = R.pick(UF); r = R.int(5, 500); z = r / 2 * Math.sqrt(uF * 1e-6 / (mH / 1000)); } while (z < 0.4 || z > 2.5);
      return zeta();
    }
    if (R.bool()) return crit(MU + 'H', 'nF', R.pick([10, 22, 47, 100, 220]), R.pick([10, 22, 47, 100, 220, 470]), -6, -9);
    mH = R.pick(MH); uF = R.pick(UF); var zt = R.pick([0.2, 0.3, 0.5, 0.7, 0.8, 1.5, 2]); H = mH / 1000; C = uF * 1e-6;
    var q = H / C, rt = Math.sqrt(q), Rn = 2 * zt * rt;
    return number('A series RLC circuit has L = ' + mH + ' mH and C = ' + num(uF) + ' ' + MU + 'F. What resistance gives it a damping ratio of ' + num(zt) + '?' + dpNote(1), Rn, { dp: 1, unit: OHM, v: 'Rz', g: { L: mH, C: uF, z: zt } },
      ['Turn the rule round: R = 2ζ ' + TIMES + ' ' + ROOT + '(L ' + DIV + ' C).', units(mH, uF), 'Divide: L ' + DIV + ' C = ' + num(H) + ' ' + DIV + ' (' + num(uF) + ' ' + TIMES + ' 10^{' + MINUS + '6}) = ' + trim(q, 3) + '.',
        'Take the square root: ' + ROOT + trim(q, 3) + ' = ' + trim(rt, 4) + '.', 'Multiply by 2ζ: 2 ' + TIMES + ' ' + num(zt) + ' ' + TIMES + ' ' + trim(rt, 4) + ' = ' + num(Rn, 1) + ' ' + OHM + '.']);
  });

  // Module 7: three-phase.
  skill('ee-3ph', 'ee-3ph-gen', 'Three-phase voltages at an instant', { calc: true, keys: [MINUS], hint: formula('v_1 = V_pk sin ' + THETA + ', v_2 = V_pk sin(' + THETA + ' ' + MINUS + ' 120' + DEG + '), v_3 = V_pk sin(' + THETA + ' ' + MINUS + ' 240' + DEG + ').  At every instant v_1 + v_2 + v_3 = 0') }, function (L, R) {
    var pk, th, n, pre = [];
    function at(pk, th, n, pk0) {
      var sh = 120 * (n - 1), a = th - sh, s = Math.sin(rad(a)), v = pk * s, exact = Math.abs(v * 2 - Math.round(v * 2)) < 1e-9, ps = pk0 || num(pk);
      if (Math.abs(s) < 1e-12) s = 0;
      var lines = n === 1 ? ['L1 is the reference: v_1 = ' + ps + ' ' + TIMES + ' sin ' + THETA + '.', 'Put in ' + THETA + ': v_1 = ' + ps + ' ' + TIMES + ' sin ' + th + DEG + '.']
        : ['L' + n + ' lags L1 by ' + sh + DEG + ': v_' + n + ' = ' + ps + ' ' + TIMES + ' sin(' + THETA + ' ' + MINUS + ' ' + sh + DEG + ').', 'Put in ' + THETA + ': ' + THETA + ' ' + MINUS + ' ' + sh + DEG + ' = ' + th + DEG + ' ' + MINUS + ' ' + sh + DEG + ' = ' + num(a) + DEG + '.'];
      lines.push('Find the sine, calculator in degrees: sin(' + num(a) + DEG + ') = ' + num(s, 4) + '.');
      lines.push('Multiply: v_' + n + ' = ' + ps + ' ' + TIMES + ' ' + br(s, 4) + ' = ' + (exact ? trim(v, 1) : num(v, 1)) + ' V.');
      return { v: v, exact: exact, lines: lines };
    }
    if (L <= 2) {
      pk = R.pick([100, 150, 200, 240, 300, 325, 340, 360]);
      if (L === 1) { th = R.int(0, 11) * 30; n = R.int(1, 3); }
      else { do { th = R.int(1, 71) * 5; } while (th % 30 === 0); n = R.int(2, 3); }
      var o = at(pk, th, n);
      return number('A balanced three-phase supply has phase voltages that each peak at ' + pk + ' V. Taking v_1 = ' + pk + ' sin ' + THETA + ', find v_' + n + ' when ' + THETA + ' = ' + th + DEG + '.' + (o.exact ? '' : dpNote(1)), o.v,
        { dp: o.exact ? null : 1, unit: 'V', v: 'v', g: { pk: pk, th: th, n: n } }, o.lines);
    }
    if (R.bool()) {
      var VL = R.pick([400, 440]), Vph = VL / RT3, pkl = Vph * Math.SQRT2;
      do { th = R.int(1, 71) * 5; } while (th % 30 === 0);
      n = R.int(1, 3);
      var o2 = at(pkl, th, n, trim(pkl, 2));
      return number('A balanced ' + VL + ' V three-phase supply is star connected. Taking v_1 = V_pk sin ' + THETA + ' for its L1 phase voltage, find v_' + n + ' when ' + THETA + ' = ' + th + DEG + '.' + dpNote(1), o2.v,
        { dp: 1, unit: 'V', v: 'line', g: { VL: VL, th: th, n: n } },
        ['In star the phase voltage is the line voltage ' + DIV + ' ' + ROOT + '3: V_ph = ' + VL + ' ' + DIV + ' ' + ROOT + '3 = ' + trim(Vph, 2) + ' V.', 'That is an RMS value. The peak is ' + ROOT + '2 times it: V_pk = ' + trim(Vph, 2) + ' ' + TIMES + ' ' + ROOT + '2 = ' + trim(pkl, 2) + ' V.'].concat(o2.lines));
    }
    pk = R.pick([100, 150, 200, 240, 300, 325, 340, 360]);
    do { th = R.int(1, 71) * 5; } while (th % 30 === 0);
    var v1 = round(pk * Math.sin(rad(th)), 1), v2 = round(pk * Math.sin(rad(th - 120)), 1), v3 = round(-(v1 + v2), 1);
    return number('In a balanced three-phase supply, at one instant v_1 = ' + num(v1) + ' V and v_2 = ' + num(v2) + ' V. Find v_3 at that instant.', v3, { unit: 'V', v: 'sum', g: { v1: v1, v2: v2 } },
      ['The three phase voltages of a balanced supply add to zero at every instant: v_1 + v_2 + v_3 = 0.', 'So v_3 = ' + MINUS + '(v_1 + v_2) = ' + MINUS + '(' + num(v1) + ' + ' + br(v2) + ') = ' + num(round(v3, 1)) + ' V.']);
  });
  skill('ee-3ph', 'ee-neutral', 'Neutral current in an unbalanced star', { calc: true, hint: formula('I_N = ' + ROOT + '(I₁² + I₂² + I₃² ' + MINUS + ' I₁I₂ ' + MINUS + ' I₂I₃ ' + MINUS + ' I₃I₁), the phasor sum of three resistive phase currents 120' + DEG + ' apart') }, function (L, R) {
    var V = R.pick([400, 440]), a, b, c;
    var rule0 = 'The neutral carries the phasor sum of the three currents, 120' + DEG + ' apart. For resistive loads that sum is the rule I_N = ' + ROOT + '(I₁² + I₂² + I₃² ' + MINUS + ' I₁I₂ ' + MINUS + ' I₂I₃ ' + MINUS + ' I₃I₁).';
    function ruleLines(a, b, c, dp, f) {
      f = f || function (x) { return num(x); };
      var S = round(a * a + b * b + c * c, 4), P = round(a * b + b * c + c * a, 4), N = Math.sqrt(Math.max(0, S - P));
      return { N: N, lines: [rule0, 'Square each current and add: ' + f(a) + '² + ' + f(b) + '² + ' + f(c) + '² = ' + plus([round(a * a, 4), round(b * b, 4), round(c * c, 4)]) + ' = ' + num(S) + '.',
        'Multiply them in pairs and add: ' + f(a) + ' ' + TIMES + ' ' + f(b) + ' + ' + f(b) + ' ' + TIMES + ' ' + f(c) + ' + ' + f(c) + ' ' + TIMES + ' ' + f(a) + ' = ' + plus([round(a * b, 4), round(b * c, 4), round(c * a, 4)]) + ' = ' + num(P) + '.',
        'Take one from the other: ' + num(S) + ' ' + MINUS + ' ' + num(P) + ' = ' + num(round(S - P, 4)) + '.', 'Take the square root: I_N = ' + ROOT + num(round(S - P, 4)) + ' = ' + num(N, dp) + ' A.'] };
    }
    var said = function (a, b, c) { return 'A ' + V + ' V star-connected supply feeds resistive loads. The phase currents are I₁ = ' + num(a) + ' A, I₂ = ' + num(b) + ' A and I₃ = ' + num(c) + ' A. Find the neutral current.'; };
    if (L === 1) {
      a = R.int(2, 8) * 5; c = R.int(0, 8) * 5;
      while (c === a) c = R.int(0, 8) * 5;
      var trio = R.bool() ? [a, a, c] : R.pick([[a, c, a], [c, a, a]]);
      var o1 = ruleLines(trio[0], trio[1], trio[2], 2);
      return number(said(trio[0], trio[1], trio[2]) + dpNote(2), o1.N, { dp: 2, unit: 'A', v: 'IN', g: { I: trio } }, o1.lines);
    }
    if (L === 2) {
      do { a = R.int(2, 60); b = R.int(2, 60); c = R.int(2, 60); } while (a === b || b === c || a === c);
      var o2 = ruleLines(a, b, c, 2);
      return number(said(a, b, c) + dpNote(2), o2.N, { dp: 2, unit: 'A', v: 'IN', g: { I: [a, b, c] } }, o2.lines);
    }
    if (R.bool()) {
      var rs, Vph = V / RT3;
      do { rs = [R.int(4, 30) * 2, R.int(4, 30) * 2, R.int(4, 30) * 2]; } while (rs[0] === rs[1] || rs[1] === rs[2] || rs[0] === rs[2]);
      var I = rs.map(function (r) { return Vph / r; }), Ir = I.map(function (x) { return round(x, 3); });
      var o3 = ruleLines(Ir[0], Ir[1], Ir[2], 2, function (x) { return num(x); });
      return number('Heaters of ' + rs[0] + ' ' + OHM + ', ' + rs[1] + ' ' + OHM + ' and ' + rs[2] + ' ' + OHM + ' are star connected to a ' + V + ' V four-wire supply, one on each phase. Find the neutral current.' + dpNote(2), o3.N,
        { dp: 2, unit: 'A', v: 'IN', g: { I: Ir, rs: rs, V: V } },
        ['In star each heater has the phase voltage: V_ph = ' + V + ' ' + DIV + ' ' + ROOT + '3 = ' + trim(Vph, 2) + ' V.'].concat(rs.map(function (r, i) { return ohmR(round(Vph, 2), r, 'I' + SUBN[i + 1], Ir[i]); }), o3.lines));
    }
    do { a = R.int(2, 60); b = R.int(2, 60); c = R.int(2, 60); } while (a === b || b === c || a === c);
    var x = a - b / 2 - c / 2, y = (c - b) * Math.sqrt(3) / 2, yb = round(b * Math.sqrt(3) / 2, 3), yc = round(c * Math.sqrt(3) / 2, 3), ys = round(yc - yb, 3), N = Math.hypot(x, y);
    return number(said(a, b, c) + ' Work it as a phasor sum.' + dpNote(2), N, { dp: 2, unit: 'A', v: 'IN', g: { I: [a, b, c] } },
      ['Draw the three currents 120' + DEG + ' apart: I₁ along the flat, I₂ at ' + MINUS + '120' + DEG + ' and I₃ at +120' + DEG + '.',
        'Flat parts: ' + a + ' + ' + b + ' cos(' + MINUS + '120' + DEG + ') + ' + c + ' cos 120' + DEG + ' = ' + a + ' ' + MINUS + ' ' + num(b / 2) + ' ' + MINUS + ' ' + num(c / 2) + ' = ' + num(x) + '.',
        'Upright parts: ' + b + ' sin(' + MINUS + '120' + DEG + ') + ' + c + ' sin 120' + DEG + ' = ' + MINUS + num(yb) + ' + ' + num(yc) + ' = ' + num(ys) + '.',
        'Add them as a right-angled triangle: I_N = ' + ROOT + '(' + br(x) + '² + ' + br(ys) + '²) = ' + num(N, 2) + ' A.']);
  });
  skill('ee-3ph', 'ee-wattmeter', 'The two-wattmeter method', { calc: true, keys: [MINUS], hint: formula('Total power P = W_1 + W_2.  tan ' + PHI + ' = ' + ROOT + '3 ' + TIMES + ' (W_1 ' + MINUS + ' W_2) ' + DIV + ' (W_1 + W_2), and the power factor is cos ' + PHI) }, function (L, R) {
    var V = R.pick([400, 440]), w1, w2;
    var lead = function (w1, w2) { return 'Two wattmeters measure the power to a ' + V + ' V three-wire load. They read W_1 = ' + num(w1) + ' kW and W_2 = ' + num(w2) + ' kW' + (w2 < 0 ? ', a negative reading once its coil was reversed to make it read.' : '.'); };
    if (L === 1) {
      do { w1 = R.int(10, 200) / 10; w2 = R.int(5, 150) / 10; } while (w2 >= w1);
      return number(lead(w1, w2) + ' Find the total power.', round(w1 + w2, 1), { unit: 'kW', v: 'P', g: { w1: w1, w2: w2 } },
        ['Use the rule: total power = W_1 + W_2.', 'P = ' + num(w1) + ' + ' + num(w2) + ' = ' + num(round(w1 + w2, 1)) + ' kW.']);
    }
    if (L === 2) {
      do { w1 = R.int(20, 200) / 10; w2 = R.bool() ? R.int(1, 150) / 10 : -R.int(1, 50) / 10; } while (w2 >= w1 || w1 + w2 <= 0.5);
      var d = round(w1 - w2, 1), s = round(w1 + w2, 1), t = RT3 * d / s, phi = dg(Math.atan(t)), pf = Math.cos(rad(phi));
      return number(lead(w1, w2) + ' Find the power factor of the load.' + dpNote(2), pf, { dp: 2, v: 'pf', g: { w1: w1, w2: w2 } },
        ['Use the rule tan ' + PHI + ' = ' + ROOT + '3 ' + TIMES + ' (W_1 ' + MINUS + ' W_2) ' + DIV + ' (W_1 + W_2).' + (w2 < 0 ? ' Keep W_2\'s minus sign in both.' : ''), 'Take one reading from the other: ' + num(w1) + ' ' + MINUS + ' ' + br(w2) + ' = ' + num(d) + '.',
          'Add them: ' + num(w1) + ' + ' + br(w2) + ' = ' + num(s) + '.', 'tan ' + PHI + ' = ' + num(RT3, 4) + ' ' + TIMES + ' ' + num(d) + ' ' + DIV + ' ' + num(s) + ' = ' + trim(t, 4) + '.',
          PHI + ' = tan^{' + MINUS + '1}(' + trim(t, 4) + ') = ' + trim(phi, 2) + DEG + '.', 'Power factor = cos ' + trim(phi, 2) + DEG + ' = ' + num(pf, 2) + '.']);
    }
    var pf3 = R.int(30, 95) / 100, P, pre = [], g, ask1 = R.bool();
    if (R.bool()) { P = R.int(5, 60); g = { P: P, pf: pf3 }; }
    else {
      var I = R.int(5, 80), W = RT3 * V * I * pf3; P = W / 1000; g = { V: V, I: I, pf: pf3 };
      pre = ['Use the rule P = ' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' I_L ' + TIMES + ' cos ' + PHI + ': ' + num(RT3, 4) + ' ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + I + ' ' + TIMES + ' ' + num(pf3) + ' = ' + trim(W, 1) + ' W, which is ' + trim(P, 3) + ' kW.'];
    }
    var ph = dg(Math.acos(pf3)), tn = Math.tan(rad(ph)), D = P * tn / RT3, ans = ask1 ? (P + D) / 2 : (P - D) / 2;
    var q = g.I ? 'A balanced ' + V + ' V three-phase load takes ' + g.I + ' A at a power factor of ' + num(pf3) + ' lagging.' : 'A balanced ' + V + ' V three-phase load takes ' + P + ' kW at a power factor of ' + num(pf3) + ' lagging.';
    return number(q + ' Two wattmeters measure it. Find the reading of ' + (ask1 ? 'the higher one, W_1, in kW.' : 'the lower one, W_2, in kW.') + dpNote(2), ans, { dp: 2, unit: 'kW', v: ask1 ? 'W1' : 'W2', g: g },
      pre.concat(['Find ' + PHI + ': cos^{' + MINUS + '1}(' + num(pf3) + ') = ' + trim(ph, 2) + DEG + '.', 'tan ' + trim(ph, 2) + DEG + ' = ' + trim(tn, 4) + '.',
        'Turn the rule round: W_1 ' + MINUS + ' W_2 = (W_1 + W_2) ' + TIMES + ' tan ' + PHI + ' ' + DIV + ' ' + ROOT + '3 = ' + trim(P, 3) + ' ' + TIMES + ' ' + trim(tn, 4) + ' ' + DIV + ' ' + num(RT3, 4) + ' = ' + trim(D, 4) + ' kW.',
        'The readings add to ' + trim(P, 3) + ' kW and differ by ' + trim(D, 4) + ' kW, so ' + (ask1 ? 'W_1 = (' + trim(P, 3) + ' + ' + trim(D, 4) + ') ' + DIV + ' 2' : 'W_2 = (' + trim(P, 3) + ' ' + MINUS + ' ' + trim(D, 4) + ') ' + DIV + ' 2') + ' = ' + num(ans, 2) + ' kW.']
        .concat(!ask1 && ans < 0 ? ['The minus sign: below a power factor of 0.5 the lower wattmeter reads backwards.'] : [])));
  });

  // Module 8: materials and cables.
  var RHO = { copper: [1.72, '0.0172', 0.0172], aluminium: [2.82, '0.0282', 0.0282] };
  function rhoGiven(m) { return (m === 'copper' ? 'Copper' : 'Aluminium') + '\'s resistivity is ' + num(RHO[m][0]) + ' ' + TIMES + ' 10^{' + MINUS + '8} ' + OHM + '·m.'; }
  function rhoLine(m) { return 'Put ' + String.fromCharCode(961) + ' in cable units. 1 mm² is 10^{' + MINUS + '6} m², so multiply by 10^{6}: ' + num(RHO[m][0]) + ' ' + TIMES + ' 10^{' + MINUS + '8} ' + TIMES + ' 10^{6} = ' + RHO[m][1] + ' ' + OHM + ' for each metre of 1 mm².'; }
  skill('ee-mat', 'ee-resistivity', 'Resistivity: R = ρL ÷ A', { calc: true, hint: formula('R = ρL ' + DIV + ' A, with L in m and A in m².  With A in mm², ρ = 1.72 ' + TIMES + ' 10^{' + MINUS + '8} ' + OHM + '·m becomes 0.0172 ' + OHM + ' for each metre of 1 mm²') }, function (L, R) {
    var rho = 'ρ', len, A, m, rr, r;
    var useRule = 'Use the rule R = ' + rho + 'L ' + DIV + ' A.';
    function forward(m, len, A, mOhm) {
      var top = RHO[m][2] * len, v = top / A;
      return { v: mOhm ? v * 1000 : v, lines: [useRule, rhoLine(m), 'Put in the numbers, L in metres and A in mm²: R = ' + RHO[m][1] + ' ' + TIMES + ' ' + len + ' ' + DIV + ' ' + num(A) + '.',
        'Multiply the top: ' + RHO[m][1] + ' ' + TIMES + ' ' + len + ' = ' + trim(top, 4) + '.', 'Divide by the area: ' + trim(top, 4) + ' ' + DIV + ' ' + num(A) + ' = ' + (mOhm ? trim(v, 6) + ' ' + OHM + '.' : num(v, 3) + ' ' + OHM + '.')]
        .concat(mOhm ? ['Turn ' + OHM + ' into m' + OHM + '. Going down a rung, multiply by 1000: ' + trim(v, 6) + ' ' + TIMES + ' 1000 = ' + num(v * 1000, 1) + ' m' + OHM + '.'] : []) };
    }
    if (L === 1) {
      len = R.int(2, 40) * 5; A = R.pick([1, 1.5, 2.5, 4, 6, 10, 16]);
      var f1 = forward('copper', len, A);
      return number('A copper core is ' + len + ' m long with a cross-section of ' + num(A) + ' mm². ' + rhoGiven('copper') + ' Find its resistance.' + dpNote(3), f1.v, { dp: 3, unit: OHM, v: 'R', g: { m: 'copper', L: len, A: A } }, f1.lines);
    }
    if (L === 2) {
      if (R.bool()) {
        len = R.int(2, 60) * 10; A = R.pick([16, 25, 35, 50, 70, 95, 120]);
        var f2 = forward('aluminium', len, A, true);
        return number('An aluminium core is ' + len + ' m long with a cross-section of ' + A + ' mm². ' + rhoGiven('aluminium') + ' Find its resistance in m' + OHM + '.' + dpNote(1), f2.v, { dp: 1, unit: 'm' + OHM, v: 'mR', g: { m: 'aluminium', L: len, A: A } }, f2.lines);
      }
      A = R.pick([1, 1.5, 2.5, 4, 6]); rr = R.int(5, 200) / 100; len = rr * A / 0.0172;
      return number('A ' + num(A) + ' mm² copper core measures ' + num(rr) + ' ' + OHM + ' from end to end. ' + rhoGiven('copper') + ' How long is it?' + dpNote(1), len, { dp: 1, unit: 'm', v: 'L', g: { m: 'copper', R: rr, A: A } },
        [useRule, rhoLine('copper'), 'Turn the rule round: L = R ' + TIMES + ' A ' + DIV + ' ' + rho + '.', 'L = ' + num(rr) + ' ' + TIMES + ' ' + num(A) + ' ' + DIV + ' 0.0172 = ' + num(len, 1) + ' m.']);
    }
    var w = R.pick(['A', 'match', 'fault']);
    if (w === 'A') {
      m = R.pick(['copper', 'aluminium']); len = R.int(2, 40) * 10; rr = R.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]); A = RHO[m][2] * len / rr;
      return number(an(m) + ' core ' + len + ' m long must have no more than ' + num(rr) + ' ' + OHM + '. ' + rhoGiven(m) + ' Find the smallest cross-section that does it, in mm².' + dpNote(2), A, { dp: 2, unit: 'mm²', v: 'A', g: { m: m, L: len, R: rr } },
        [useRule, rhoLine(m), 'Turn the rule round: A = ' + rho + 'L ' + DIV + ' R.', 'Multiply the top: ' + RHO[m][1] + ' ' + TIMES + ' ' + len + ' = ' + trim(RHO[m][2] * len, 4) + '.', 'Divide by R: ' + trim(RHO[m][2] * len, 4) + ' ' + DIV + ' ' + num(rr) + ' = ' + num(A, 2) + ' mm².']);
    }
    if (w === 'match') {
      A = R.pick([1.5, 2.5, 4, 6, 10, 16, 25, 35, 50]); var Aal = A * 2.82 / 1.72;
      return number('An aluminium core must have the same resistance as a ' + num(A) + ' mm² copper core of the same length. Copper\'s resistivity is 1.72 ' + TIMES + ' 10^{' + MINUS + '8} ' + OHM + '·m and aluminium\'s is 2.82 ' + TIMES + ' 10^{' + MINUS + '8} ' + OHM + '·m. What cross-section does it need, in mm²?' + dpNote(2), Aal,
        { dp: 2, unit: 'mm²', v: 'match', g: { A: A } },
        [useRule + ' The same R and the same L means ' + rho + ' ' + DIV + ' A must stay the same.', 'So the area grows in step with ' + rho + ': A = ' + num(A) + ' ' + TIMES + ' 2.82 ' + DIV + ' 1.72.', 'A = ' + num(Aal, 2) + ' mm².']);
    }
    A = R.pick([1.5, 2.5, 4, 6]); r = R.int(10, 200) / 100; var Lc = r * A / 0.0172, dist = Lc / 2;
    return number('A short between the two cores of a ' + num(A) + ' mm² copper cable reads ' + num(r) + ' ' + OHM + ' from the near end: both cores in series, out to the fault and back. ' + rhoGiven('copper') + ' How far away is the fault?' + dpNote(1), dist,
      { dp: 1, unit: 'm', v: 'fault', g: { R: r, A: A } },
      [rhoLine('copper'), 'Turn the rule round: L = R ' + TIMES + ' A ' + DIV + ' ' + rho + '.', 'L = ' + num(r) + ' ' + TIMES + ' ' + num(A) + ' ' + DIV + ' 0.0172 = ' + trim(Lc, 3) + ' m of core.', 'That core goes out and back, so halve it: ' + trim(Lc, 3) + ' ' + DIV + ' 2 = ' + num(dist, 1) + ' m.']);
  });
  skill('ee-mat', 'ee-tempco', 'Resistance and temperature', { calc: true, hint: formula('R_2 = R_1 ' + TIMES + ' (1 + α ' + TIMES + ' ' + DELTA + 't), with R_1 at 20 °C and α = 0.0039 per °C for copper.  Turned round: ' + DELTA + 't = (R_2 ' + DIV + ' R_1 ' + MINUS + ' 1) ' + DIV + ' α') }, function (L, R) {
    var a = 0.0039, given = 'Copper\'s temperature coefficient is α = 0.0039 per °C, from 20 °C.', useRule = 'Use the rule R_2 = R_1 ' + TIMES + ' (1 + α ' + TIMES + ' ' + DELTA + 't).';
    function up(R1, dt, dp, u) {
      var k = round(a * dt, 6), f = 1 + k, v = R1 * f;
      return { v: v, lines: [useRule, 'Multiply α by the rise: 0.0039 ' + TIMES + ' ' + num(dt) + ' = ' + num(k) + '.', 'Add 1: 1 + ' + num(k) + ' = ' + num(f) + '.', 'Multiply: R_2 = ' + num(R1) + ' ' + TIMES + ' ' + num(f) + ' = ' + num(v, dp) + ' ' + u + '.'] };
    }
    var R1, t2, dt, R2;
    if (L === 1) {
      R1 = R.int(2, 200) / 10; t2 = R.int(5, 18) * 5; dt = t2 - 20;
      var o = up(R1, dt, 3, OHM);
      return number('A copper winding measures ' + num(R1) + ' ' + OHM + ' at 20 °C. ' + given + ' Find its resistance at ' + t2 + ' °C.' + dpNote(3), o.v, { dp: 3, unit: OHM, v: 'R2', g: { R1: R1, t1: 20, t2: t2 } },
        ['Find the rise: ' + DELTA + 't = ' + t2 + ' ' + MINUS + ' 20 = ' + dt + ' °C.'].concat(o.lines));
    }
    var riseLines = function (R1, R2, dp, extra) {
      var q = R2 / R1, d = (q - 1) / a;
      return ['Turn the rule round: ' + DELTA + 't = (R_2 ' + DIV + ' R_1 ' + MINUS + ' 1) ' + DIV + ' α.', 'Divide: ' + num(R2) + ' ' + DIV + ' ' + num(R1) + ' = ' + trim(q, 5) + '.', 'Take away 1: ' + trim(q, 5) + ' ' + MINUS + ' 1 = ' + trim(q - 1, 5) + '.',
        'Divide by α: ' + trim(q - 1, 5) + ' ' + DIV + ' 0.0039 = ' + (extra ? trim(d, 2) : num(d, dp)) + ' °C.'];
    };
    if (L === 2) {
      if (R.bool()) {
        R1 = R.int(10, 180) * 5; t2 = R.pick([60, 70, 80, 90]); dt = t2 - 20;
        var o2 = up(R1, dt, 1, 'm' + OHM);
        return number('A copper cable core measures ' + R1 + ' m' + OHM + ' at 20 °C. ' + given + ' Find its resistance at ' + t2 + ' °C, in m' + OHM + '.' + dpNote(1), o2.v, { dp: 1, unit: 'm' + OHM, v: 'R2', g: { R1: R1, t1: 20, t2: t2 } },
          ['Find the rise: ' + DELTA + 't = ' + t2 + ' ' + MINUS + ' 20 = ' + dt + ' °C.'].concat(o2.lines));
      }
      R1 = R.int(5, 200) / 10; dt = R.int(10, 80); R2 = round(R1 * (1 + a * dt) + R.int(-4, 4) / 1000, 3);
      return number('A copper coil measures ' + num(R1) + ' ' + OHM + ' at 20 °C and ' + num(R2) + ' ' + OHM + ' when warm. ' + given + ' By how many degrees has it warmed?' + dpNote(1), (R2 / R1 - 1) / a, { dp: 1, unit: '°C', v: 'dt', g: { R1: R1, R2: R2 } }, riseLines(R1, R2, 1));
    }
    var w = R.pick(['temp', 'cold', 'two']);
    if (w === 'temp') {
      R1 = R.int(5, 200) / 10; dt = R.int(20, 90); R2 = round(R1 * (1 + a * dt) + R.int(-4, 4) / 1000, 3);
      var d = (R2 / R1 - 1) / a;
      return number('A motor winding measures ' + num(R1) + ' ' + OHM + ' cold, at 20 °C, and ' + num(R2) + ' ' + OHM + ' straight after a run. ' + given + ' Estimate the winding temperature after the run.' + dpNote(1), 20 + d, { dp: 1, unit: '°C', v: 'temp', g: { R1: R1, R2: R2 } },
        riseLines(R1, R2, 1, true).concat(['Add the 20 °C it started at: 20 + ' + trim(d, 2) + ' = ' + num(20 + d, 1) + ' °C.']));
    }
    if (w === 'cold') {
      R2 = R.int(5, 300) / 10; t2 = R.int(6, 18) * 5; dt = t2 - 20; var fct = 1 + a * dt;
      return number('A copper winding measures ' + num(R2) + ' ' + OHM + ' at ' + t2 + ' °C. ' + given + ' Find its resistance at 20 °C.' + dpNote(3), R2 / fct, { dp: 3, unit: OHM, v: 'cold', g: { R2: R2, t2: t2 } },
        ['Find the rise: ' + DELTA + 't = ' + t2 + ' ' + MINUS + ' 20 = ' + dt + ' °C.', 'Turn the rule round: R_1 = R_2 ' + DIV + ' (1 + α ' + TIMES + ' ' + DELTA + 't).', 'Work out the bracket: 1 + 0.0039 ' + TIMES + ' ' + dt + ' = ' + num(round(fct, 6)) + '.',
          'Divide: R_1 = ' + num(R2) + ' ' + DIV + ' ' + num(round(fct, 6)) + ' = ' + num(R2 / fct, 3) + ' ' + OHM + '.']);
    }
    var ta = R.int(5, 12) * 5, tb = R.int(9, 18) * 5;
    while (tb === ta) tb = R.int(9, 18) * 5;
    var Ra = R.int(5, 200) / 10, fa = round(1 + a * (ta - 20), 6), R20 = Ra / fa, fb = round(1 + a * (tb - 20), 6), Rb = R20 * fb;
    return number('A copper winding measures ' + num(Ra) + ' ' + OHM + ' at ' + ta + ' °C. ' + given + ' Find its resistance at ' + tb + ' °C.' + dpNote(3), Rb, { dp: 3, unit: OHM, v: 'two', g: { Ra: Ra, ta: ta, tb: tb } },
      ['The rule works from 20 °C, so go back to 20 °C first: R_20 = ' + num(Ra) + ' ' + DIV + ' (1 + 0.0039 ' + TIMES + ' ' + num(ta - 20) + ') = ' + num(Ra) + ' ' + DIV + ' ' + num(fa) + ' = ' + trim(R20, 4) + ' ' + OHM + '.',
        'Then forward to ' + tb + ' °C: 1 + 0.0039 ' + TIMES + ' ' + (tb - 20) + ' = ' + num(fb) + '.', 'Multiply: R = ' + trim(R20, 4) + ' ' + TIMES + ' ' + num(fb) + ' = ' + num(Rb, 3) + ' ' + OHM + '.']);
  });
  skill('ee-mat', 'ee-dielectric', 'Dielectric strength and breakdown', { calc: true, hint: formula('Breakdown voltage = dielectric strength ' + TIMES + ' thickness (kV/mm ' + TIMES + ' mm gives kV).  Thickness = voltage ' + TIMES + ' safety factor ' + DIV + ' dielectric strength') }, function (L, R) {
    var ES = [10, 12, 15, 18, 20, 24, 25, 30, 40], E = R.pick(ES), t, V, SF, Vb;
    var take = ' Take its dielectric strength as ' + E + ' kV/mm.', useRule = 'Use the rule: breakdown voltage = dielectric strength ' + TIMES + ' thickness.';
    if (L === 1) {
      t = R.int(1, 30) / 10; Vb = E * t;
      return number('An insulating layer is ' + num(t) + ' mm thick.' + take + ' At what voltage does it break down?', Vb, { unit: 'kV', v: 'Vb', g: { E: E, t: t } },
        [useRule, 'kV/mm times mm gives kV: ' + E + ' ' + TIMES + ' ' + num(t) + ' = ' + num(Vb) + ' kV.']);
    }
    if (L === 2) {
      if (R.bool()) {
        V = R.pick([1, 2, 2.5, 3, 4, 5, 6, 10]); SF = R.pick([2, 3, 4, 5]); t = V * SF / E;
        return number('Insulation must withstand ' + num(V) + ' kV with a safety factor of ' + SF + '.' + take + ' What thickness does it need, in mm?' + dpNote(2), t, { dp: 2, unit: 'mm', v: 't', g: { E: E, V: V, SF: SF } },
          ['Multiply the voltage by the safety factor: ' + num(V) + ' ' + TIMES + ' ' + SF + ' = ' + num(V * SF) + ' kV. The layer must hold that.', 'Turn the rule round: thickness = voltage ' + DIV + ' dielectric strength.', 't = ' + num(V * SF) + ' ' + DIV + ' ' + E + ' = ' + num(t, 2) + ' mm.']);
      }
      var um = R.pick([25, 50, 75, 100, 125, 150, 200, 250]); E = R.pick([100, 120, 150, 200, 250]); t = um / 1000; Vb = E * t;
      return number('A film is ' + um + ' ' + MU + 'm thick. Take its dielectric strength as ' + E + ' kV/mm. At what voltage does it break down?' + dpNote(2), Vb, { dp: 2, unit: 'kV', v: 'Vb', g: { E: E, t: t } },
        ['Turn ' + MU + 'm into mm. Going up a rung, divide by 1000: ' + um + ' ' + DIV + ' 1000 = ' + num(t) + ' mm.', useRule, 'kV/mm times mm gives kV: ' + E + ' ' + TIMES + ' ' + num(t) + ' = ' + num(Vb, 2) + ' kV.']);
    }
    var w = R.pick(['work', 'peak', 'sf']);
    if (w === 'work') {
      t = R.int(2, 40) / 10; SF = R.pick([2, 2.5, 3, 4, 5]); Vb = E * t;
      return number('An insulating layer is ' + num(t) + ' mm thick.' + take + ' With a safety factor of ' + num(SF) + ', what is the highest working voltage it should see, in kV?' + dpNote(2), Vb / SF, { dp: 2, unit: 'kV', v: 'work', g: { E: E, t: t, SF: SF } },
        [useRule, 'kV/mm times mm gives kV: ' + E + ' ' + TIMES + ' ' + num(t) + ' = ' + num(Vb) + ' kV.', 'Divide by the safety factor: ' + num(Vb) + ' ' + DIV + ' ' + num(SF) + ' = ' + num(Vb / SF, 2) + ' kV.']);
    }
    if (w === 'peak') {
      var Vr = R.pick([0.4, 0.44, 3.3, 6.6, 11]); SF = R.pick([2, 3, 4, 5]); var pk = 1.414 * Vr; t = pk * SF / E;
      return number('Insulation on ' + an(Vr < 1 ? num(Vr * 1000) + ' V' : num(Vr) + ' kV', true) + ' RMS AC system must hold the peak voltage with a safety factor of ' + SF + '.' + take + ' What thickness does it need, in mm?' + dpNote(3), t, { dp: 3, unit: 'mm', v: 'peak', g: { E: E, Vr: Vr, SF: SF } },
        (Vr < 1 ? ['Turn V into kV. Going up a rung, divide by 1000: ' + num(Vr * 1000) + ' ' + DIV + ' 1000 = ' + num(Vr) + ' kV.'] : []).concat([
          'Insulation must hold the peak, not the RMS value: peak = 1.414 ' + TIMES + ' RMS = 1.414 ' + TIMES + ' ' + num(Vr) + ' = ' + trim(pk, 4) + ' kV.', 'Multiply by the safety factor: ' + trim(pk, 4) + ' ' + TIMES + ' ' + SF + ' = ' + trim(pk * SF, 4) + ' kV.',
          'Turn the rule round: thickness = voltage ' + DIV + ' dielectric strength = ' + trim(pk * SF, 4) + ' ' + DIV + ' ' + E + ' = ' + num(t, 3) + ' mm.']));
    }
    t = R.int(2, 40) / 10; V = R.pick([0.4, 0.44, 1, 3.3, 6.6, 11]); Vb = E * t;
    while (Vb <= V) { t = R.int(2, 40) / 10; Vb = E * t; }
    return number('An insulating layer ' + num(t) + ' mm thick works at ' + num(V) + ' kV.' + take + ' What is its safety factor?' + dpNote(1), Vb / V, { dp: 1, v: 'sf', g: { E: E, t: t, V: V } },
      [useRule, 'kV/mm times mm gives kV: ' + E + ' ' + TIMES + ' ' + num(t) + ' = ' + num(Vb) + ' kV.', 'Safety factor = breakdown ' + DIV + ' working voltage = ' + num(Vb) + ' ' + DIV + ' ' + num(V) + ' = ' + num(Vb / V, 1) + '.']);
  });
  skill('ee-mat', 'ee-hysteresis', 'Hysteresis loss', { calc: true, hint: formula('Power lost = loop area ' + TIMES + ' volume ' + TIMES + ' frequency: the energy lost in each m³ every cycle (J/m³), times the m³, times the cycles each second') }, function (L, R) {
    var area = R.int(4, 24) * 25, f = R.pick([50, 60]), vol, P;
    var useRule = 'Use the rule P = loop area ' + TIMES + ' volume ' + TIMES + ' frequency.';
    var loop = ' Its B–H loop has an area of ' + area + ' J/m³: that much energy is lost in each cubic metre every cycle.';
    if (L === 1) {
      vol = R.pick([0.001, 0.002, 0.0025, 0.004, 0.005, 0.008, 0.01, 0.012, 0.015, 0.02]); P = area * vol * f;
      return number('A transformer core has a volume of ' + num(vol) + ' m³.' + loop + ' Find its hysteresis loss at ' + f + ' Hz.' + dpNote(2), P, { dp: 2, unit: 'W', v: 'P', g: { area: area, vol: vol, f: f } },
        [useRule, 'P = ' + area + ' ' + TIMES + ' ' + num(vol) + ' ' + TIMES + ' ' + f + ' = ' + num(P, 2) + ' W.']);
    }
    if (L === 2) {
      var cm = R.int(5, 200) * 100; vol = cm / 1e6;
      var cmLine = 'Turn cm³ into m³. A cubic metre is 1 000 000 cm³, so divide: ' + cm + ' ' + DIV + ' 1 000 000 = ' + num(vol) + ' m³.';
      if (R.bool()) { P = area * vol * f; return number('A core has a volume of ' + cm + ' cm³.' + loop + ' Find its hysteresis loss at ' + f + ' Hz.' + dpNote(2), P, { dp: 2, unit: 'W', v: 'P', g: { area: area, vol: vol, f: f } }, [cmLine, useRule, 'P = ' + area + ' ' + TIMES + ' ' + num(vol) + ' ' + TIMES + ' ' + f + ' = ' + num(P, 2) + ' W.']); }
      var Ec = area * vol;
      return number('A core has a volume of ' + cm + ' cm³.' + loop + ' How much energy does the whole core lose each cycle, in J?' + dpNote(3), Ec, { dp: 3, unit: 'J', v: 'E', g: { area: area, vol: vol } },
        [cmLine, 'Each cubic metre loses ' + area + ' J a cycle, so multiply by the volume: ' + area + ' ' + TIMES + ' ' + num(vol) + ' = ' + num(Ec, 3) + ' J.']);
    }
    var w = R.pick(['mass', 'area', 'freq']);
    if (w === 'mass') {
      var kg = R.int(4, 120); vol = kg / 7650; P = area * vol * f;
      return number(an(kg + ' kg') + ' silicon-steel core has a density of 7650 kg/m³.' + loop + ' Find its hysteresis loss at ' + f + ' Hz.' + dpNote(1), P, { dp: 1, unit: 'W', v: 'P', g: { area: area, vol: vol, f: f } },
        ['Find the volume: volume = mass ' + DIV + ' density = ' + kg + ' ' + DIV + ' 7650 = ' + sig(vol, 5) + ' m³.', useRule, 'P = ' + area + ' ' + TIMES + ' ' + sig(vol, 5) + ' ' + TIMES + ' ' + f + ' = ' + num(P, 1) + ' W.']);
    }
    if (w === 'area') {
      vol = R.pick([0.002, 0.004, 0.005, 0.008, 0.01, 0.02]); P = R.int(10, 300) / 2; var ar = P / (vol * f);
      return number('A core of ' + num(vol) + ' m³ loses ' + num(P) + ' W to hysteresis at ' + f + ' Hz. Find the area of its B–H loop, in J/m³.' + dpNote(1), ar, { dp: 1, unit: 'J/m³', v: 'area', g: { P: P, vol: vol, f: f } },
        ['Turn the rule round: loop area = P ' + DIV + ' (volume ' + TIMES + ' frequency).', 'Multiply the bottom: ' + num(vol) + ' ' + TIMES + ' ' + f + ' = ' + num(vol * f) + '.', 'Divide: ' + num(P) + ' ' + DIV + ' ' + num(vol * f) + ' = ' + num(ar, 1) + ' J/m³.']);
    }
    var f1 = R.pick([50, 60]), f2 = R.pick([60, 50, 400]), P1 = R.int(10, 400) / 2;
    while (f2 === f1) f2 = R.pick([60, 50, 400]);
    return number('A core loses ' + num(P1) + ' W to hysteresis at ' + f1 + ' Hz. Find its hysteresis loss at ' + f2 + ' Hz, with the same peak flux density.' + dpNote(1), P1 * f2 / f1, { dp: 1, unit: 'W', v: 'freq', g: { P1: P1, f1: f1, f2: f2 } },
      ['The loop loses the same energy every cycle, so the loss rises in step with the frequency.', 'P = ' + num(P1) + ' ' + TIMES + ' ' + f2 + ' ' + DIV + ' ' + f1 + ' = ' + num(P1 * f2 / f1, 1) + ' W.']);
  });
  skill('ee-mat', 'ee-derate', 'Derating a cable', { calc: true, keys: [MINUS], hint: formula('I_z = I_t ' + TIMES + ' C_a ' + TIMES + ' C_g ' + TIMES + ' C_i: the tabulated rating times every correction factor.  The cable carries the load when I_z is at least I_b') }, function (L, R) {
    var It = R.pick([20, 24, 27, 30, 36, 42, 50, 63, 80, 100]), Ca = R.pick([0.71, 0.79, 0.87, 0.91, 0.94, 0.97]), Cg = R.pick([0.5, 0.57, 0.65, 0.7, 0.8]), Ci = R.pick([0.5, 0.55, 0.68, 0.81, 0.89]);
    var fac = L === 1 ? [['C_a', Ca], ['C_g', Cg]] : [['C_a', Ca], ['C_g', Cg], ['C_i', Ci]];
    var facs = andList(fac.map(function (x) { return x[0] + ' = ' + num(x[1]); }));
    var lead = 'A cable has a tabulated current rating I_t of ' + It + ' A. Its correction factors are ' + facs + (L === 1 ? ', for the ambient temperature and grouping.' : ', for the ambient temperature, grouping and thermal insulation.');
    var steps = [], run = It;
    fac.forEach(function (x, i) { var nx = run * x[1]; steps.push('Multiply by ' + x[0] + ': ' + trim(run, 4) + ' ' + TIMES + ' ' + num(x[1]) + ' = ' + (i === fac.length - 1 ? '{{LAST}}' : trim(nx, 4)) + ' A.'); run = nx; });
    var Iz = run, last = function (dp) { return steps.map(function (s) { return s.replace('{{LAST}}', dp == null ? trim(Iz, 4) : num(Iz, dp)); }); };
    var g = { It: It, f: fac.map(function (x) { return x[1]; }) };
    if (L <= 2) return number(lead + ' Find its current rating I_z.' + dpNote(2), Iz, { dp: 2, unit: 'A', v: 'Iz', g: g }, ['Use the rule I_z = I_t ' + TIMES + ' the correction factors, one at a time.'].concat(last(2)));
    var Ib = R.int(Math.round(Iz * 0.7), Math.round(Iz * 1.2));
    g.Ib = Ib;
    if (R.bool()) {
      var k = Ca * Cg * Ci, need = Ib / k;
      return number('A circuit has a design current I_b of ' + Ib + ' A. Its cable\'s correction factors are C_a = ' + num(Ca) + ', C_g = ' + num(Cg) + ' and C_i = ' + num(Ci) + '. What tabulated rating I_t must the cable have, at least?' + dpNote(2), need,
        { dp: 2, unit: 'A', v: 'It', g: { Ib: Ib, f: [Ca, Cg, Ci] } },
        ['Turn the rule round: I_t = I_b ' + DIV + ' (C_a ' + TIMES + ' C_g ' + TIMES + ' C_i).', 'Multiply the factors: ' + num(Ca) + ' ' + TIMES + ' ' + num(Cg) + ' ' + TIMES + ' ' + num(Ci) + ' = ' + trim(k, 6) + '.', 'Divide: ' + Ib + ' ' + DIV + ' ' + trim(k, 6) + ' = ' + num(need, 2) + ' A.']);
    }
    var m = Iz - Ib;
    return number(lead + ' It must carry a design current I_b of ' + Ib + ' A. By how many amps does I_z exceed I_b? Give a negative answer if it falls short.' + dpNote(2), m, { dp: 2, unit: 'A', v: 'margin', g: g },
      ['Use the rule I_z = I_t ' + TIMES + ' the correction factors, one at a time.'].concat(last(), ['Take away the design current: ' + trim(Iz, 4) + ' ' + MINUS + ' ' + Ib + ' = ' + num(m, 2) + ' A.',
        m >= 0 ? 'Positive, so the cable carries the load.' : 'Negative, so this cable is too small for the load.']));
  });
  skill('ee-mat', 'ee-ageing', 'Insulation ageing: the 10 °C rule', { calc: true, hint: formula('life = rated life ' + DIV + ' 2^{' + DELTA + 'T ' + DIV + ' 10}, with ' + DELTA + 'T the degrees over the rating.  Turned round: ' + DELTA + 'T = 10 ' + TIMES + ' log(rated life ' + DIV + ' life) ' + DIV + ' log 2') }, function (L, R) {
    var RT = [70, 90, 105, 130, 155], rating = R.pick(RT), life, dT, run;
    var ruleQ = ' Use the rule of thumb that its life halves for every 10 °C it runs above its rating.';
    function down(life, dT, unit, dp) {
      var n = dT / 10, k = Math.pow(2, n), v = life / k;
      return { v: v, lines: ['Count the 10 °C steps: ' + dT + ' ' + DIV + ' 10 = ' + num(n) + '.', 'Each step halves the life, so divide by 2^{' + num(n) + '}: 2^{' + num(n) + '} = ' + trim(k, 4) + '.', 'Life = ' + grouped(num(life)) + ' ' + DIV + ' ' + trim(k, 4) + ' = ' + num(v, dp) + ' ' + unit + '.'] };
    }
    if (L === 1) {
      dT = R.pick([10, 20, 30, 40]); life = R.pick([20, 25, 30, 40]); run = rating + dT;
      var o = down(life, dT, 'years', 2);
      return number('Insulation rated for ' + rating + ' °C lasts ' + life + ' years at that temperature.' + ruleQ + ' How long does it last running at ' + run + ' °C?' + dpNote(2), o.v, { dp: 2, unit: 'years', v: 'life', g: { life: life, dT: dT } },
        ['Find how far over its rating it runs: ' + run + ' ' + MINUS + ' ' + rating + ' = ' + dT + ' °C.'].concat(o.lines));
    }
    if (L === 2) {
      do { dT = R.int(3, 35); } while (dT % 10 === 0);
      var hrs = R.bool(); life = hrs ? R.pick([20000, 30000, 40000, 100000]) : R.pick([20, 25, 30, 40]); run = rating + dT;
      var o2 = down(life, dT, hrs ? 'h' : 'years', hrs ? 0 : 2);
      return number('Insulation rated for ' + rating + ' °C lasts ' + grouped(num(life)) + (hrs ? ' hours' : ' years') + ' at that temperature.' + ruleQ + ' How long does it last running at ' + run + ' °C' + (hrs ? ', in hours?' + ' Give your answer to the nearest hour.' : '?' + dpNote(2)), o2.v,
        { dp: hrs ? 0 : 2, unit: hrs ? 'h' : 'years', v: 'life', g: { life: life, dT: dT } },
        ['Find how far over its rating it runs: ' + run + ' ' + MINUS + ' ' + rating + ' = ' + dT + ' °C.'].concat(o2.lines));
    }
    var w = R.pick(['rise', 'temp', 'cool']);
    if (w === 'cool') {
      dT = R.pick([5, 10, 15, 20, 25]); life = R.pick([20, 25, 30, 40]); run = rating - dT; var k = Math.pow(2, dT / 10), v = life * k;
      return number('Insulation rated for ' + rating + ' °C lasts ' + life + ' years at that temperature.' + ruleQ + ' Running cooler works the other way. How long does it last running at ' + run + ' °C?' + dpNote(1), v, { dp: 1, unit: 'years', v: 'cool', g: { life: life, dT: dT } },
        ['Find how far below its rating it runs: ' + rating + ' ' + MINUS + ' ' + run + ' = ' + dT + ' °C.', 'Each 10 °C below doubles the life, so multiply by 2^{' + num(dT / 10) + '}: 2^{' + num(dT / 10) + '} = ' + trim(k, 4) + '.', 'Life = ' + life + ' ' + TIMES + ' ' + trim(k, 4) + ' = ' + num(v, 1) + ' years.']);
    }
    var pair;
    do { pair = [R.pick([20, 25, 30, 40]), R.pick([3, 4, 5, 6, 7.5, 10, 12])]; } while (pair[1] >= pair[0] || Math.abs(Math.log2(pair[0] / pair[1]) - Math.round(Math.log2(pair[0] / pair[1]))) < 1e-9);
    var ratio = pair[0] / pair[1], lr = Math.log10(ratio), l2 = Math.log10(2), dd = 10 * lr / l2;
    var lines = ['Turn the rule round: ' + DELTA + 'T = 10 ' + TIMES + ' log(rated life ' + DIV + ' life) ' + DIV + ' log 2.', 'Divide the lives: ' + pair[0] + ' ' + DIV + ' ' + num(pair[1]) + ' = ' + trim(ratio, 4) + '.',
      'Take logs: log ' + trim(ratio, 4) + ' ' + DIV + ' log 2 = ' + trim(lr, 4) + ' ' + DIV + ' ' + trim(l2, 4) + ' = ' + trim(lr / l2, 4) + '.'];
    var lead = 'Insulation rated for ' + rating + ' °C lasts ' + pair[0] + ' years at that temperature.' + ruleQ;
    if (w === 'rise') return number(lead + ' How many degrees over its rating cut its life to ' + num(pair[1]) + ' years?' + dpNote(1), dd, { dp: 1, unit: '°C', v: 'rise', g: { life: pair[0], target: pair[1] } },
      lines.concat(['Times 10: ' + DELTA + 'T = 10 ' + TIMES + ' ' + trim(lr / l2, 4) + ' = ' + num(dd, 1) + ' °C.']));
    return number(lead + ' What is the hottest it may run and still last ' + num(pair[1]) + ' years?' + dpNote(1), rating + dd, { dp: 1, unit: '°C', v: 'temp', g: { life: pair[0], target: pair[1], rating: rating } },
      lines.concat(['Times 10: ' + DELTA + 'T = 10 ' + TIMES + ' ' + trim(lr / l2, 4) + ' = ' + trim(dd, 2) + ' °C.', 'Add it to the rating: ' + rating + ' + ' + trim(dd, 2) + ' = ' + num(rating + dd, 1) + ' °C.']));
  });

  // ---------- the electrical curriculum, Stage 3: Modules 9 to 12 (docs/courses/electrical/CURRICULUM.md) ----------
  // Worked as Stage 2 is: one action a line, the numbers written in again. A triangle only where
  // each corner holds one value (Φ = MMF ÷ S, V = IR, P = VI for one switch or one Zener, V_out = D × V_in,
  // Φ = BA, T = 1 ÷ f); a rule in one line where a corner would hold a product, a constant or a power
  // (S = l ÷ (µ0 × µr × A), E = 4.44 × f × N × Φmax, Z × (N_1 ÷ N_2)², x² × P_c, N_s = 120 × f ÷ P,
  // E = V − I_a × R_a, V_out = V_in ÷ (1 − D), ΔV = I ÷ (f × C)). Constants come in the question
  // (µ0, the rectifier factors, a starter's DOL multiple). Supplies: 50 or 60 Hz; single-phase sums on
  // 230 V or 110 V and below; 400 V or 440 V three-phase with √3, never P = VI on a three-phase supply;
  // 440 V to 115 V only as a plain step-down, with no sum on either side's supply. Binary and hex
  // answers are typed as patterns (kind 'code'), read as text, never as a decimal number.
  var MU0 = 4 * Math.PI * 1e-7, MU0s = '4' + PI + ' ' + TIMES + ' 10^{' + MINUS + '7}';
  // A pattern as it is written: binary in fours from the right (1011 0110), hex in capitals.
  function nib(s) { return s.replace(/\B(?=([01]{4})+$)/g, ' '); }
  function bits(v, w) { var s = (v >>> 0).toString(2); while (s.length < w) s = '0' + s; return nib(s); }
  function hex(v) { return v.toString(16).toUpperCase(); }
  // A binary or hex pattern to type: `width` bits asked for (0 when any length will do).
  function code(q, value, base, width, steps, o) {
    o = o || {};
    var s = value.toString(base).toUpperCase();
    if (base === 2) while (s.length < width) s = '0' + s;
    return { kind: 'code', q: grouped(q), value: value, base: base, width: base === 2 ? width || 0 : 0, answer: base === 2 ? nib(s) : s, key: s, steps: steps.map(grouped), v: o.v || '', g: o.g || null };
  }
  function up(x, a, b, dp) { return 'Turn ' + a + ' into ' + b + '. Going up a rung, divide by 1000: ' + (x >= 1000 ? trim(x, 0) : trim(x, 6)) + ' ' + DIV + ' 1000 = ' + (dp == null ? trim(x / 1000, 9) : num(x / 1000, dp)) + ' ' + b + '.'; }
  function down(x, a, b, dp) { return 'Turn ' + a + ' into ' + b + '. Going down a rung, multiply by 1000: ' + sig(x, 6) + ' ' + TIMES + ' 1000 = ' + (dp == null ? sig(x * 1000, 6) : num(x * 1000, dp)) + ' ' + b + '.'; }
  function times(a, b) { return trim(a, 6) + ' ' + TIMES + ' ' + trim(b, 6); }
  // "= 86.34, which is 86 turns", or "= 270 turns" when it comes out whole.
  function whole(x, unit) { return Math.abs(x - Math.round(x)) < 1e-9 ? num(Math.round(x)) + ' ' + unit + '.' : num(x, 2) + ', which is ' + num(x, 0) + ' ' + unit + '.'; }

  // Module 9: transformers and magnetism.
  function cmLines(lcm, Acm) {
    return ['Turn cm into m. Divide by 100: ' + num(lcm) + ' ' + DIV + ' 100 = ' + num(lcm / 100) + ' m.',
      'Turn cm² into m². A square metre holds 10 000 cm², so divide by 10 000: ' + num(Acm) + ' ' + DIV + ' 10 000 = ' + num(Acm / 1e4) + ' m².'];
  }
  // S = l ÷ (µ0 µr A), l in m and A in m², worked as two lines.
  function relLines(l, mur, A, who) {
    var bot = MU0 * mur * A, S = l / bot;
    return { S: S, lines: ['Use the rule S = l ' + DIV + ' (µ0 ' + TIMES + ' µr ' + TIMES + ' A)' + (who ? ' for the ' + who : '') + '. Multiply the bottom first: ' + MU0s + ' ' + TIMES + ' ' + num(mur) + ' ' + TIMES + ' ' + num(A) + ' = ' + sci(bot, 5) + '.',
      'Divide: S' + (who ? '_' + who.split(' ')[0] : '') + ' = ' + num(l) + ' ' + DIV + ' (' + sci(bot, 5) + ') = ' + trim(S, 0) + ' A/Wb.'] };
  }
  skill('ee-tx', 'ee-reluctance', 'Reluctance and the magnetic circuit', { calc: true, hint: formula('S = l ' + DIV + ' (µ0 ' + TIMES + ' µr ' + TIMES + ' A), with l in m, A in m² and µ0 = ' + MU0s + ' H/m.  Air has µr = 1.  ' + FLUX + ' = MMF ' + DIV + ' S, by the triangle: MMF on top, ' + FLUX + ' and S side by side') }, function (L, R) {
    var MUR = [400, 500, 600, 800, 1000, 1200, 1500, 2000, 2500, 3000], AC = [2, 2.5, 4, 5, 6, 8, 10, 12, 16, 20], S, F, phi, lcm, Acm, mur, o;
    var mu0Given = ' Take µ0 = ' + MU0s + ' H/m.';
    if (L === 1) {
      S = R.int(2, 40) * 50000; var w = R.pick(['phi', 'F', 'S']);
      if (w === 'phi') {
        F = R.int(2, 40) * 50; phi = F / S;
        return number('A magnetic circuit has a reluctance of ' + num(S) + ' A/Wb. A coil drives an MMF of ' + F + ' At round it. Find the flux, in mWb.' + dpNote(3), phi * 1000, { dp: 3, unit: 'mWb', v: 'phi', g: { S: S, F: F } },
          ['Cover ' + FLUX + ' in the triangle. MMF sits over S, so divide: ' + FLUX + ' = ' + F + ' ' + DIV + ' ' + num(S) + ' = ' + sig(phi, 6) + ' Wb.', down(phi, 'Wb', 'mWb', 3)]);
      }
      phi = R.int(1, 40) / 4; F = phi / 1000 * S;
      if (w === 'F') return number('A flux of ' + num(phi) + ' mWb flows round a magnetic circuit whose reluctance is ' + num(S) + ' A/Wb. What MMF drives it?' + dpNote(1), F, { dp: 1, unit: 'At', v: 'F', g: { S: S, phi: phi } },
        [up(phi, 'mWb', 'Wb'), 'Cover MMF in the triangle. ' + FLUX + ' and S sit side by side, so multiply: MMF = ' + times(phi / 1000, S) + ' = ' + num(F, 1) + ' At.']);
      return number('An MMF of ' + num(F) + ' At drives a flux of ' + num(phi) + ' mWb round a magnetic circuit. Find its reluctance.', S, { dp: 0, unit: 'A/Wb', v: 'S', g: { F: F, phi: phi } },
        [up(phi, 'mWb', 'Wb'), 'Cover S in the triangle. MMF sits over ' + FLUX + ', so divide: S = ' + num(F) + ' ' + DIV + ' ' + trim(phi / 1000, 9) + ' = ' + num(S, 0) + ' A/Wb.']);
    }
    lcm = R.int(8, 60); Acm = R.pick(AC); mur = R.pick(MUR);
    var ring = 'An iron ring has a mean length of ' + lcm + ' cm and a cross-section of ' + num(Acm) + ' cm². Its relative permeability is ' + mur + '.';
    if (L === 2) {
      o = relLines(lcm / 100, mur, Acm / 1e4);
      if (R.bool()) return number(ring + mu0Given + ' Find its reluctance, in kA/Wb.' + dpNote(1), o.S / 1000, { dp: 1, unit: 'kA/Wb', v: 'ring', g: { l: lcm, A: Acm, mur: mur } },
        cmLines(lcm, Acm).concat(o.lines, [up(o.S, 'A/Wb', 'kA/Wb', 1)]));
      var N, I, B;
      do { lcm = R.int(8, 60); Acm = R.pick(AC); mur = R.pick(MUR); N = R.int(2, 40) * 25; I = R.int(1, 20) / 4; o = relLines(lcm / 100, mur, Acm / 1e4); B = N * I / o.S / (Acm / 1e4); } while (B < 0.2 || B > 1.5);
      phi = N * I / o.S;
      return number('An iron ring has a mean length of ' + lcm + ' cm and a cross-section of ' + num(Acm) + ' cm². Its relative permeability is ' + mur + '. A coil of ' + N + ' turns on it carries ' + num(I) + ' A.' + mu0Given + ' Find the flux, in mWb.' + dpNote(3), phi * 1000,
        { dp: 3, unit: 'mWb', v: 'phi2', g: { l: lcm, A: Acm, mur: mur, N: N, I: I } },
        cmLines(lcm, Acm).concat(o.lines, ['Cover MMF in the triangle. N and I sit side by side, so multiply: MMF = ' + N + ' ' + TIMES + ' ' + num(I) + ' = ' + num(N * I) + ' At.',
          'Cover ' + FLUX + ' in the triangle. MMF sits over S, so divide: ' + FLUX + ' = ' + num(N * I) + ' ' + DIV + ' ' + trim(o.S, 0) + ' = ' + sig(phi, 6) + ' Wb.', down(phi, 'Wb', 'mWb', 3)]));
    }
    var g = R.pick([0.25, 0.5, 1, 1.5, 2]), w3 = R.pick(['ratio', 'total', 'flux']);
    var core = 'An iron core has a path ' + lcm + ' cm long and a cross-section of ' + num(Acm) + ' cm². Its relative permeability is ' + mur + '. An air gap ' + num(g) + ' mm long is cut across it.';
    if (w3 === 'ratio') {
      var gcm = g / 10, ratio = gcm * mur / lcm;
      return number(core + ' How many times the iron\'s reluctance is the gap\'s?' + dpNote(2), ratio, { dp: 2, v: 'ratio', g: { l: lcm, gap: g, mur: mur } },
        ['Use the rule S = l ' + DIV + ' (µ0 ' + TIMES + ' µr ' + TIMES + ' A) for each. Air has µr = 1.', 'The gap and the iron share µ0 and A, so those cancel when one S is divided by the other.',
          'That leaves S_gap ' + DIV + ' S_iron = (gap length ' + DIV + ' 1) ' + DIV + ' (iron length ' + DIV + ' µr) = gap length ' + TIMES + ' µr ' + DIV + ' iron length.',
          'Put the gap in cm. Divide by 10: ' + num(g) + ' ' + DIV + ' 10 = ' + num(gcm) + ' cm.', 'Ratio = ' + num(gcm) + ' ' + TIMES + ' ' + mur + ' ' + DIV + ' ' + lcm + ' = ' + num(ratio, 2) + '.',
          'A gap ' + num(g) + ' mm long adds ' + num(ratio, 2) + ' times the reluctance of the whole iron path.']);
    }
    var A = Acm / 1e4, oi = relLines(lcm / 100, mur, A, 'iron'), og = relLines(g / 1000, 1, A, 'gap'), St = oi.S + og.S;
    var gapM = 'Turn the gap into m. Divide by 1000: ' + num(g) + ' ' + DIV + ' 1000 = ' + num(g / 1000) + ' m.';
    var add = 'The two are in series, so add them: S = ' + trim(oi.S, 0) + ' + ' + trim(og.S, 0) + ' = ' + trim(St, 0) + ' A/Wb.';
    if (w3 === 'total') return number(core + mu0Given + ' Find the total reluctance, in kA/Wb.' + dpNote(1), St / 1000, { dp: 1, unit: 'kA/Wb', v: 'total', g: { l: lcm, A: Acm, mur: mur, gap: g } },
      cmLines(lcm, Acm).concat(oi.lines, [gapM], og.lines, [add, up(St, 'A/Wb', 'kA/Wb', 1)]));
    var N3 = R.int(4, 40) * 50, I3 = R.int(1, 20) / 4, F3 = N3 * I3, ph3 = F3 / St;
    return number(core + ' A coil of ' + N3 + ' turns on it carries ' + num(I3) + ' A.' + mu0Given + ' Find the flux, in mWb.' + dpNote(3), ph3 * 1000, { dp: 3, unit: 'mWb', v: 'flux', g: { l: lcm, A: Acm, mur: mur, gap: g, N: N3, I: I3 } },
      cmLines(lcm, Acm).concat(oi.lines, [gapM], og.lines, [add, 'Cover MMF in the triangle. N and I sit side by side, so multiply: MMF = ' + N3 + ' ' + TIMES + ' ' + num(I3) + ' = ' + num(F3) + ' At.',
        'Cover ' + FLUX + ' in the triangle. MMF sits over S, so divide: ' + FLUX + ' = ' + num(F3) + ' ' + DIV + ' ' + trim(St, 0) + ' = ' + sig(ph3, 6) + ' Wb.', down(ph3, 'Wb', 'mWb', 3)]));
  });
  skill('ee-tx', 'ee-tx-emf', 'The transformer EMF equation', { calc: true, hint: formula('E = 4.44 ' + TIMES + ' f ' + TIMES + ' N ' + TIMES + ' ' + FLUX + 'max, with ' + FLUX + 'max in Wb.  Turned round: N = E ' + DIV + ' (4.44 ' + TIMES + ' f ' + TIMES + ' ' + FLUX + 'max) and ' + FLUX + 'max = E ' + DIV + ' (4.44 ' + TIMES + ' f ' + TIMES + ' N)') }, function (L, R) {
    var PH = [0.5, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10], f = R.pick([50, 60]), N, ph, E, Wb;
    var ruleE = 'Use the rule E = 4.44 ' + TIMES + ' f ' + TIMES + ' N ' + TIMES + ' ' + FLUX + 'max';
    if (L === 1) {
      N = R.int(2, 40) * 25; ph = R.pick(PH); Wb = ph / 1000; E = 4.44 * f * N * Wb;
      return number('A transformer winding has ' + N + ' turns on a core whose flux peaks at ' + num(ph) + ' mWb. The supply is ' + f + ' Hz. Find the EMF induced in the winding.' + dpNote(1), E, { dp: 1, unit: 'V', v: 'E', g: { f: f, N: N, phi: ph } },
        [up(ph, 'mWb', 'Wb'), ruleE + ': E = 4.44 ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + N + ' ' + TIMES + ' ' + num(Wb) + ' = ' + num(E, 1) + ' V.']);
    }
    var EV = [230, 110, 24, 48, 12, 400, 440, 115, 240];
    E = R.pick(EV);
    if (L === 2) {
      ph = R.pick(PH); Wb = ph / 1000;
      if (R.bool()) {
        var bot = 4.44 * f * Wb; N = E / bot;
        return number('A ' + f + ' Hz transformer winding must give ' + E + ' V, with a peak core flux of ' + num(ph) + ' mWb. How many turns does it need?' + dpNote(0).replace('0 decimal places', 'the nearest whole turn'), N,
          { dp: 0, unit: 'turns', v: 'N', g: { f: f, E: E, phi: ph } },
          [up(ph, 'mWb', 'Wb'), 'Turn the rule round: N = E ' + DIV + ' (4.44 ' + TIMES + ' f ' + TIMES + ' ' + FLUX + 'max).', 'Multiply the bottom: 4.44 ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + num(Wb) + ' = ' + trim(bot, 6) + '.',
            'Divide: N = ' + E + ' ' + DIV + ' ' + trim(bot, 6) + ' = ' + whole(N, 'turns')]);
      }
      var b2, p2;
      do { N = R.int(2, 60) * 10; b2 = 4.44 * f * N; p2 = E / b2; } while (p2 < 0.0005 || p2 > 0.01);
      return number('A winding of ' + N + ' turns gives ' + E + ' V on a ' + f + ' Hz supply. Find the peak flux in its core, in mWb.' + dpNote(2), p2 * 1000, { dp: 2, unit: 'mWb', v: 'phi', g: { f: f, E: E, N: N } },
        ['Turn the rule round: ' + FLUX + 'max = E ' + DIV + ' (4.44 ' + TIMES + ' f ' + TIMES + ' N).', 'Multiply the bottom: 4.44 ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + N + ' = ' + trim(b2, 2) + '.',
          'Divide: ' + FLUX + 'max = ' + E + ' ' + DIV + ' ' + trim(b2, 2) + ' = ' + sig(p2, 6) + ' Wb.', down(p2, 'Wb', 'mWb', 2)]);
    }
    if (R.bool()) {
      var Acm, B3, b3, p3;
      do { N = R.int(2, 60) * 10; Acm = R.pick([4, 5, 6, 8, 10, 12, 16, 20, 25, 30]); b3 = 4.44 * f * N; p3 = E / b3; B3 = p3 / (Acm / 1e4); } while (B3 < 0.8 || B3 > 1.7);
      return number('A ' + f + ' Hz transformer winding of ' + N + ' turns gives ' + E + ' V. Its core has a cross-section of ' + Acm + ' cm². Find the peak flux density in the core.' + dpNote(2), B3, { dp: 2, unit: 'T', v: 'B', g: { f: f, E: E, N: N, A: Acm } },
        ['Turn the rule round: ' + FLUX + 'max = E ' + DIV + ' (4.44 ' + TIMES + ' f ' + TIMES + ' N).', 'Multiply the bottom: 4.44 ' + TIMES + ' ' + f + ' ' + TIMES + ' ' + N + ' = ' + trim(b3, 2) + '.',
          'Divide: ' + FLUX + 'max = ' + E + ' ' + DIV + ' ' + trim(b3, 2) + ' = ' + sig(p3, 6) + ' Wb.',
          'Turn cm² into m². Divide by 10 000: ' + Acm + ' ' + DIV + ' 10 000 = ' + num(Acm / 1e4) + ' m².',
          'Cover B in the triangle. ' + FLUX + ' sits over A, so divide: B = ' + sig(p3, 6) + ' ' + DIV + ' ' + num(Acm / 1e4) + ' = ' + num(B3, 2) + ' T.']);
    }
    var f1 = R.pick([50, 60]), f2 = f1 === 50 ? 60 : 50; ph = R.pick(PH);
    var ph2 = ph * f1 / f2;
    return number('A transformer built for ' + E + ' V at ' + f1 + ' Hz has a peak core flux of ' + num(ph) + ' mWb. It is run on ' + E + ' V at ' + f2 + ' Hz. Find its peak flux now, in mWb.' + dpNote(2), ph2, { dp: 2, unit: 'mWb', v: 'freq', g: { phi: ph, f1: f1, f2: f2 } },
      ['In E = 4.44 ' + TIMES + ' f ' + TIMES + ' N ' + TIMES + ' ' + FLUX + 'max, the volts and the turns stay the same, so ' + FLUX + 'max ' + TIMES + ' f stays the same.', 'Use the rule ' + FLUX + '₂ = ' + FLUX + '₁ ' + TIMES + ' f₁ ' + DIV + ' f₂.',
        FLUX + '₂ = ' + num(ph) + ' ' + TIMES + ' ' + f1 + ' ' + DIV + ' ' + f2 + ' = ' + num(ph2, 2) + ' mWb.',
        f2 < f1 ? 'The flux rises at the lower frequency, so the core runs nearer saturation and hotter.' : 'The flux falls at the higher frequency, so the core runs further from saturation.']);
  });
  skill('ee-tx', 'ee-tx-reflect', 'A load seen from the primary', { calc: true, hint: formula('Z_p = Z_s ' + TIMES + ' (N_1 ' + DIV + ' N_2)².  The turns ratio is the voltage ratio: N_1 ' + DIV + ' N_2 = V_1 ' + DIV + ' V_2.  The current steps the other way: I_p = I_s ' + TIMES + ' N_2 ' + DIV + ' N_1') }, function (L, R) {
    var ZS = [2, 4, 5, 8, 10, 12, 15, 16, 20, 25, 50], N1, N2, Z, k;
    var ruleZ = function (Z, k2, Zp, dp) { return 'Use the rule Z_p = Z_s ' + TIMES + ' (N_1 ' + DIV + ' N_2)²: Z_p = ' + num(Z) + ' ' + TIMES + ' ' + trim(k2, 4) + ' = ' + (dp == null ? trim(Zp, 4) : num(Zp, dp)) + ' ' + OHM + '.'; };
    if (L === 1) {
      N2 = R.int(2, 30) * 10; k = R.pick([2, 3, 4, 5, 10, 0.5, 0.25]); N1 = N2 * k; Z = R.pick(ZS);
      return number('A transformer has ' + N1 + ' turns on its primary and ' + N2 + ' on its secondary. ' + an(num(Z) + ' ' + OHM) + ' load sits on the secondary. What impedance does the primary see?', Z * k * k,
        { dp: 4, unit: OHM, v: 'Zp', g: { N1: N1, N2: N2, Z: Z } },
        ['Find the turns ratio: N_1 ' + DIV + ' N_2 = ' + N1 + ' ' + DIV + ' ' + N2 + ' = ' + num(k) + '.', 'Square it: ' + num(k) + '² = ' + num(k * k) + '.', ruleZ(Z, k * k, Z * k * k),
          k > 1 ? 'Seen from the primary, a step-down transformer makes the load look bigger.' : 'Seen from the primary, a step-up transformer makes the load look smaller.']);
    }
    var PAIRS = [[440, 115], [230, 24], [230, 12], [230, 110], [110, 24], [230, 48]], c = R.pick(PAIRS), V1 = c[0], V2 = c[1], r = V1 / V2;
    if (L === 2) {
      if (V1 === 440 || R.bool()) {
        Z = R.int(2, 60);
        return number('A ' + V1 + ' V to ' + V2 + ' V step-down transformer has ' + an(Z + ' ' + OHM, true) + ' impedance on its ' + V2 + ' V side. What impedance does that look like from the ' + V1 + ' V side?' + dpNote(1), Z * r * r,
          { dp: 1, unit: OHM, v: 'Zv', g: { V1: V1, V2: V2, Z: Z } },
          ['The turns ratio is the voltage ratio: N_1 ' + DIV + ' N_2 = ' + V1 + ' ' + DIV + ' ' + V2 + ' = ' + trim(r, 4) + '.', 'Square it: ' + trim(r, 4) + '² = ' + trim(r * r, 4) + '.', ruleZ(Z, r * r, Z * r * r, 1)]);
      }
      var heat = R.int(2, 40), Is = V2 / heat, Ip = Is * V2 / V1;
      return number('A ' + V1 + ' V to ' + V2 + ' V transformer feeds ' + an(heat + ' ' + OHM, true) + ' heater on its secondary. Taking the transformer as ideal, find its primary current.' + dpNote(3), Ip,
        { dp: 3, unit: 'A', v: 'Ip', g: { V1: V1, V2: V2, R: heat } },
        [ohmR(V2, heat, 'I_s', Is), 'The current steps the other way to the voltage. Use the rule I_p = I_s ' + TIMES + ' V_2 ' + DIV + ' V_1.', 'I_p = ' + trim(Is, 4) + ' ' + TIMES + ' ' + V2 + ' ' + DIV + ' ' + V1 + ' = ' + num(Ip, 3) + ' A.']);
    }
    var Zs = R.pick([2, 4, 8, 15, 16, 32, 50, 75]), Zp = R.pick([100, 150, 200, 300, 450, 600, 800, 1000, 1200, 2000]), q = Zp / Zs, rt = Math.sqrt(q);
    var lead = 'A signal source works best into ' + Zp + ' ' + OHM + '. Its load is ' + Zs + ' ' + OHM + ', so a transformer is put between them to make the load look like ' + Zp + ' ' + OHM + '.';
    var lines = ['Turn the rule round: (N_1 ' + DIV + ' N_2)² = Z_p ' + DIV + ' Z_s.', 'Divide: ' + Zp + ' ' + DIV + ' ' + Zs + ' = ' + trim(q, 4) + '.', 'Take the square root: N_1 ' + DIV + ' N_2 = ' + ROOT + trim(q, 4) + ' = ' + trim(rt, 4) + '.'];
    if (R.bool()) return number(lead + ' What turns ratio N_1 ' + DIV + ' N_2 does it need?' + dpNote(2), rt, { dp: 2, v: 'match', g: { Zp: Zp, Zs: Zs } }, lines.slice(0, 2).concat(['Take the square root: N_1 ' + DIV + ' N_2 = ' + ROOT + trim(q, 4) + ' = ' + num(rt, 2) + '.']));
    N1 = R.int(4, 40) * 50;
    return number(lead + ' Its primary has ' + N1 + ' turns. How many turns does its secondary need?' + dpNote(0).replace('0 decimal places', 'the nearest whole turn'), N1 / rt, { dp: 0, unit: 'turns', v: 'N2', g: { Zp: Zp, Zs: Zs, N1: N1 } },
      lines.concat(['Divide the primary turns by the ratio: N_2 = ' + N1 + ' ' + DIV + ' ' + trim(rt, 4) + ' = ' + whole(N1 / rt, 'turns')]));
  });
  skill('ee-tx', 'ee-tx-eff', 'Transformer efficiency and its peak', { calc: true, hint: formula('At a fraction x of full load, copper loss = x² ' + TIMES + ' P_c and iron loss = P_i at any load.  Output = x ' + TIMES + ' kVA ' + TIMES + ' power factor.  Efficiency = output ' + DIV + ' (output + losses) ' + TIMES + ' 100.  Peak efficiency at x = ' + ROOT + '(P_i ' + DIV + ' P_c)') }, function (L, R) {
    var S = R.pick([25, 50, 100, 150, 200, 250, 315, 500]), Pi = S * R.int(2, 6), Pc = S * R.int(8, 20), pct = R.pick(L === 1 ? [20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 110, 120] : [25, 40, 50, 60, 75, 80, 90, 100]), x = pct / 100, pf = R.pick([0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1]);
    var lead = 'A ' + S + ' kVA transformer has an iron loss of ' + num(Pi) + ' W and a full-load copper loss of ' + num(Pc) + ' W.';
    var xLine = 'Write the load as a fraction of full load: x = ' + pct + ' ' + DIV + ' 100 = ' + num(x) + '.';
    var cu = x * x * Pc, cuLines = function (dp) { return [xLine, 'Square it: ' + num(x) + '² = ' + num(x * x) + '.', 'Use the rule copper loss = x² ' + TIMES + ' P_c: ' + num(x * x) + ' ' + TIMES + ' ' + num(Pc) + ' = ' + (dp == null ? trim(cu, 4) : num(cu, dp)) + ' W.']; };
    if (L === 1) {
      if (R.bool()) return number(lead + ' Find its copper loss at ' + pct + '% of full load.' + dpNote(1), cu, { dp: 1, unit: 'W', v: 'cu', g: { Pc: Pc, x: x } }, cuLines(1));
      return number(lead + ' Find its total loss at ' + pct + '% of full load.' + dpNote(1), cu + Pi, { dp: 1, unit: 'W', v: 'loss', g: { Pc: Pc, Pi: Pi, x: x } },
        cuLines().concat(['Add the iron loss. It stays the same at any load: ' + trim(cu, 4) + ' + ' + num(Pi) + ' = ' + num(cu + Pi, 1) + ' W.']));
    }
    function eta(out, loss, lines, v, g) {
      var inp = out + loss, e = out / inp * 100;
      return number(lines.q + dpNote(2), e, { dp: 2, unit: '%', v: v, g: g },
        lines.pre.concat(['Add the output and the losses to get the input: ' + num(out) + ' + ' + trim(loss, 4) + ' = ' + trim(inp, 4) + ' W.',
          'Use the rule efficiency = output ' + DIV + ' input ' + TIMES + ' 100: ' + num(out) + ' ' + DIV + ' ' + trim(inp, 4) + ' ' + TIMES + ' 100 = ' + num(e, 2) + '%.']));
    }
    if (L === 2) {
      var outK = x * S * pf, out = outK * 1000;
      return eta(out, cu + Pi, { q: lead + ' Find its efficiency at ' + pct + '% of full load and a power factor of ' + num(pf) + '.',
        pre: [xLine, 'Find the output: x ' + TIMES + ' kVA ' + TIMES + ' power factor = ' + num(x) + ' ' + TIMES + ' ' + S + ' ' + TIMES + ' ' + num(pf) + ' = ' + trim(outK, 4) + ' kW, which is ' + num(out) + ' W.']
          .concat(cuLines().slice(1), ['Add the iron loss: ' + trim(cu, 4) + ' + ' + num(Pi) + ' = ' + trim(cu + Pi, 4) + ' W.']) }, 'eta', { S: S, Pi: Pi, Pc: Pc, x: x, pf: pf });
    }
    var xm = Math.sqrt(Pi / Pc), w = R.pick(['x', 'kVA', 'peak']);
    var xLines = ['Peak efficiency comes where the copper loss equals the iron loss: x² ' + TIMES + ' P_c = P_i.', 'Use the rule x = ' + ROOT + '(P_i ' + DIV + ' P_c): ' + ROOT + '(' + num(Pi) + ' ' + DIV + ' ' + num(Pc) + ') = ' + ROOT + trim(Pi / Pc, 5) + ' = ' + trim(xm, 4) + '.'];
    if (w === 'x') return number(lead + ' At what percentage of full load is its efficiency highest?' + dpNote(1), xm * 100, { dp: 1, unit: '%', v: 'xmax', g: { Pi: Pi, Pc: Pc } }, xLines.concat(['As a percentage of full load: ' + trim(xm, 4) + ' ' + TIMES + ' 100 = ' + num(xm * 100, 1) + '%.']));
    if (w === 'kVA') return number(lead + ' At what load, in kVA, is its efficiency highest?' + dpNote(1), xm * S, { dp: 1, unit: 'kVA', v: 'kva', g: { S: S, Pi: Pi, Pc: Pc } },
      xLines.concat(['Multiply by the rating: ' + trim(xm, 4) + ' ' + TIMES + ' ' + S + ' = ' + num(xm * S, 1) + ' kVA.']));
    var oK = xm * S * pf, o = oK * 1000;
    return eta(o, 2 * Pi, { q: lead + ' Find its highest efficiency, at a power factor of ' + num(pf) + '.',
      pre: xLines.concat(['Find the output there: x ' + TIMES + ' kVA ' + TIMES + ' power factor = ' + trim(xm, 4) + ' ' + TIMES + ' ' + S + ' ' + TIMES + ' ' + num(pf) + ' = ' + trim(oK, 4) + ' kW, which is ' + trim(o, 1) + ' W.',
        'At the peak the copper loss equals the iron loss, so the losses are 2 ' + TIMES + ' ' + num(Pi) + ' = ' + num(2 * Pi) + ' W.']) }, 'peak', { S: S, Pi: Pi, Pc: Pc, pf: pf });
  });
  var VG = [['Yy0', 0], ['Dd0', 0], ['Dz0', 0], ['Dyn1', 1], ['Yd1', 1], ['Yzn1', 1], ['Dyn5', 5], ['Yd5', 5], ['Yy6', 6], ['Dd6', 6], ['Dyn11', 11], ['Yd11', 11], ['Yzn11', 11]];
  function clock(h) { return h === 0 ? '12 o\'clock, the same place as the HV phasor' : h + ' o\'clock'; }
  function hourLines(name, h) {
    return ['The number at the end of ' + name + ' is the hour the LV phasor points to, with the HV phasor at 12: ' + clock(h) + '.', 'Each hour on the clock is 360' + DEG + ' ' + DIV + ' 12 = 30' + DEG + '.'];
  }
  skill('ee-tx', 'ee-vector', 'Vector groups: the clock method', { calc: true, keys: [MINUS], hint: rule('The HV phasor sits at 12 o\'clock. The number in the vector group is the hour the LV phasor points to, and each hour is 30' + DEG + ', measured clockwise as a lag. So Dyn1: LV lags by 30' + DEG + '. Dyn11: 330' + DEG + ', which is LV leading by 30' + DEG + '.') }, function (L, R) {
    var c = R.pick(VG), name = c[0], h = c[1], a = h * 30;
    if (L === 1) {
      if (R.bool()) return number('A three-phase transformer is vector group ' + name + '. With the HV phasor at 12 o\'clock, how many degrees clockwise is the LV phasor?', a, { unit: DEG, v: 'angle', g: { h: h } },
        hourLines(name, h).concat(['Multiply: ' + h + ' ' + TIMES + ' 30' + DEG + ' = ' + a + DEG + '.']));
      var lag = R.pick([30, 150, 180, 330, 60, 120, 300, 210, 240, 90]), lead = lag === 330 || lag === 300;
      var said = lead ? 'leads the HV by ' + (360 - lag) + DEG : 'lags the HV by ' + lag + DEG;
      return number('The LV phasor of a three-phase transformer ' + said + '. What clock number goes at the end of its vector group?', lag / 30, { v: 'hour', g: { lag: lag } },
        (lead ? ['A lead of ' + (360 - lag) + DEG + ' is a lag of 360' + DEG + ' ' + MINUS + ' ' + (360 - lag) + DEG + ' = ' + lag + DEG + ', clockwise from 12.'] : [])
          .concat(['Each hour on the clock is 30' + DEG + '.', 'Divide: ' + lag + ' ' + DIV + ' 30 = ' + (lag / 30) + '.', 'So the clock number is ' + (lag / 30) + '.']));
    }
    function signed(h) { var d = h * 30; return d > 180 ? 360 - d : -d; }
    if (L === 2) {
      if (R.bool()) {
        do { c = R.pick(VG); } while (c[1] === 6);
        name = c[0]; h = c[1]; a = h * 30;
        var s = signed(h);
        return number('In a ' + name + ' transformer, give the LV phasor\'s angle from the HV phasor the short way round: positive if the LV leads, negative if it lags.', s, { unit: DEG, v: 'signed', g: { h: h } },
          hourLines(name, h).concat(['Clockwise from 12 is a lag: ' + h + ' ' + TIMES + ' 30' + DEG + ' = ' + a + DEG + '.'],
            a > 180 ? ['That is more than 180' + DEG + ', so go the short way round: 360' + DEG + ' ' + MINUS + ' ' + a + DEG + ' = ' + (360 - a) + DEG + ' anticlockwise.', 'Anticlockwise is a lead: ' + s + DEG + '.']
              : a === 0 ? ['The LV and HV phasors line up: 0' + DEG + '.'] : ['A lag counts as negative: ' + num(s) + DEG + '.']));
      }
      var d1, d2;
      do { d1 = R.pick(VG); d2 = R.pick(VG); } while (d1[1] === d2[1]);
      var diff = Math.abs(d1[1] - d2[1]) * 30, sh = Math.min(diff, 360 - diff);
      return number('Two transformers, ' + d1[0] + ' and ' + d2[0] + ', are fed from the same HV busbar. How many degrees apart are their LV phasors, the short way round?', sh, { unit: DEG, v: 'pair', g: { h1: d1[1], h2: d2[1] } },
        ['Each hour on the clock is 30' + DEG + '.', d1[0] + ' points to ' + clock(d1[1]) + ': ' + d1[1] + ' ' + TIMES + ' 30' + DEG + ' = ' + (d1[1] * 30) + DEG + '.', d2[0] + ' points to ' + clock(d2[1]) + ': ' + d2[1] + ' ' + TIMES + ' 30' + DEG + ' = ' + (d2[1] * 30) + DEG + '.',
          'Take one from the other: ' + Math.max(d1[1], d2[1]) * 30 + ' ' + MINUS + ' ' + Math.min(d1[1], d2[1]) * 30 + ' = ' + diff + DEG + '.'].concat(diff > 180 ? ['That is more than 180' + DEG + ', so go the short way round: 360' + DEG + ' ' + MINUS + ' ' + diff + DEG + ' = ' + sh + DEG + '.'] : [],
          ['They are ' + sh + DEG + ' apart, so these two must never be run in parallel.']));
    }
    if (R.bool()) {
      do { c = R.pick(VG); } while (c[1] === 0 || c[1] === 6);
      name = c[0]; h = c[1]; a = h * 30;
      var f = R.pick([50, 60]), s3 = signed(h), ang = Math.abs(s3), T = 1000 / f, t = ang / 360 * T, after = s3 < 0;
      return number('A ' + name + ' transformer is on a ' + f + ' Hz supply. How many ms ' + (after ? 'after' : 'before') + ' the HV phase voltage peaks does the matching LV phase voltage peak?' + dpNote(2), t, { dp: 2, unit: 'ms', v: 'ms', g: { h: h, f: f } },
        hourLines(name, h).concat([h + ' ' + TIMES + ' 30' + DEG + ' = ' + a + DEG + (a > 180 ? ', which is a lead of 360' + DEG + ' ' + MINUS + ' ' + a + DEG + ' = ' + ang + DEG + '.' : ', a lag.'),
          'Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' ' + f + ' = ' + trim(T, 4) + ' ms.', 'Use the rule t = ' + PHI + ' ' + DIV + ' 360' + DEG + ' ' + TIMES + ' T: ' + ang + ' ' + DIV + ' 360 ' + TIMES + ' ' + trim(T, 4) + ' = ' + num(t, 2) + ' ms.']));
    }
    var e1, e2;
    do { e1 = R.pick(VG); e2 = R.pick(VG); } while (e1[1] === e2[1]);
    var V = R.pick([400, 440]), df = Math.abs(e1[1] - e2[1]) * 30, th = Math.min(df, 360 - df), dv = 2 * V * Math.sin(th / 2 * Math.PI / 180);
    return number('A ' + e1[0] + ' and a ' + e2[0] + ' transformer, both ' + V + ' V on the LV side, are wrongly connected in parallel. What voltage is left between their matching LV terminals to drive a circulating current?' + dpNote(1), dv,
      { dp: 1, unit: 'V', v: 'circ', g: { h1: e1[1], h2: e2[1], V: V } },
      ['Find each LV phasor\'s angle: ' + e1[1] + ' ' + TIMES + ' 30' + DEG + ' = ' + (e1[1] * 30) + DEG + ' and ' + e2[1] + ' ' + TIMES + ' 30' + DEG + ' = ' + (e2[1] * 30) + DEG + '.',
        'The short way round, they are ' + th + DEG + ' apart.', 'Two equal phasors ' + th + DEG + ' apart differ by the rule 2 ' + TIMES + ' V ' + TIMES + ' sin(' + PHI + ' ' + DIV + ' 2).',
        'Halve the angle: ' + th + ' ' + DIV + ' 2 = ' + num(th / 2) + DEG + ', and sin ' + num(th / 2) + DEG + ' = ' + trim(Math.sin(th / 2 * Math.PI / 180), 4) + '.',
        'Multiply: 2 ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + trim(Math.sin(th / 2 * Math.PI / 180), 4) + ' = ' + num(dv, 1) + ' V.']);
  });
  skill('ee-tx', 'ee-ct', 'Current transformers: ratio and burden', { calc: true, hint: formula('A 300/5 CT gives 5 A for 300 A: the ratio is 300 ' + DIV + ' 5 = 60.  I_s = I_p ' + DIV + ' ratio.  Burden VA = I_s² ' + TIMES + ' Z, with Z the meter, relay and leads in ' + OHM + '.  Never open a live CT\'s secondary') }, function (L, R) {
    var PRI = [50, 75, 100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1500, 2000], pri = R.pick(PRI), sec = R.pick([5, 5, 1]), k = pri / sec, Ip, Is;
    var ct = pri + '/' + sec + ' CT';
    var ratio = 'Find the ratio: ' + pri + ' ' + DIV + ' ' + sec + ' = ' + num(k) + '. Each secondary amp stands for ' + num(k) + ' primary amps.';
    if (L === 1) {
      if (R.bool()) {
        Ip = R.int(4, 20) * pri / 20;
        return number('A ' + ct + ' has ' + num(Ip) + ' A flowing in its primary. Find its secondary current.' + dpNote(2), Ip / k, { dp: 2, unit: 'A', v: 'Is', g: { pri: pri, sec: sec, Ip: Ip } },
          [ratio, 'Divide the primary current by it: ' + num(Ip) + ' ' + DIV + ' ' + num(k) + ' = ' + num(Ip / k, 2) + ' A.']);
      }
      Is = R.int(4, 20) * sec / 20;
      return number('An ammeter on a ' + ct + '\'s secondary reads ' + num(Is) + ' A. Find the current in the primary.' + dpNote(1), Is * k, { dp: 1, unit: 'A', v: 'Ip', g: { pri: pri, sec: sec, Is: Is } },
        [ratio, 'Multiply the secondary current by it: ' + num(Is) + ' ' + TIMES + ' ' + num(k) + ' = ' + num(Is * k, 1) + ' A.']);
    }
    if (L === 2) {
      if (R.bool()) {
        var relay = R.pick([0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 1, 2]), lead = R.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.5]), Z = relay + lead;
        return number('A ' + ct + ' feeds a relay of ' + num(relay) + ' ' + OHM + ' through leads of ' + num(lead) + ' ' + OHM + ', there and back. Find its burden at the rated secondary current of ' + sec + ' A.' + dpNote(2), sec * sec * Z,
          { dp: 2, unit: 'VA', v: 'VA', g: { sec: sec, Z: Z } },
          ['Add the resistances in the loop: ' + num(relay) + ' + ' + num(lead) + ' = ' + trim(Z, 4) + ' ' + OHM + '.', 'Use the rule VA = I² ' + TIMES + ' Z.', 'Square the current: ' + sec + '² = ' + sec * sec + '.', 'Multiply: ' + sec * sec + ' ' + TIMES + ' ' + trim(Z, 4) + ' = ' + num(sec * sec * Z, 2) + ' VA.']);
      }
      var VA = R.pick([2.5, 5, 7.5, 10, 15, 20, 30]);
      return number('A ' + sec + ' A CT is rated at ' + num(VA) + ' VA. What is the largest total impedance it can drive at its rated current?' + dpNote(2), VA / (sec * sec), { dp: 2, unit: OHM, v: 'Zmax', g: { sec: sec, VA: VA } },
        ['Turn the rule VA = I² ' + TIMES + ' Z round: Z = VA ' + DIV + ' I².', 'Square the current: ' + sec + '² = ' + sec * sec + '.', 'Divide: ' + num(VA) + ' ' + DIV + ' ' + sec * sec + ' = ' + num(VA / (sec * sec), 2) + ' ' + OHM + '.']);
    }
    if (R.bool()) {
      var VAr = R.pick([5, 7.5, 10, 15, 20, 30]), rel;
      do { rel = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]); } while (rel >= VAr);
      var spare = VAr - rel, Rl = spare / (sec * sec);
      return number('A ' + num(VAr) + ' VA, ' + sec + ' A CT feeds a relay whose burden is ' + num(rel) + ' VA at ' + sec + ' A. What is the most resistance the leads may have, there and back?' + dpNote(3), Rl,
        { dp: 3, unit: OHM, v: 'leads', g: { sec: sec, VA: VAr, rel: rel } },
        ['Find the VA left for the leads: ' + num(VAr) + ' ' + MINUS + ' ' + num(rel) + ' = ' + num(spare) + ' VA.', 'Turn the rule VA = I² ' + TIMES + ' Z round: Z = VA ' + DIV + ' I².', 'Square the current: ' + sec + '² = ' + sec * sec + '.',
          'Divide: ' + num(spare) + ' ' + DIV + ' ' + sec * sec + ' = ' + num(Rl, 3) + ' ' + OHM + '.']);
    }
    var Zt = R.pick([0.1, 0.2, 0.25, 0.4, 0.48, 0.5, 0.6, 0.8, 1.2]);
    Ip = R.int(5, 19) * pri / 20; Is = Ip / k;
    return number('A ' + ct + ' feeds a meter and its leads, ' + num(Zt) + ' ' + OHM + ' in all. The primary carries ' + num(Ip) + ' A. Find the burden on the CT now.' + dpNote(2), Is * Is * Zt,
      { dp: 2, unit: 'VA', v: 'part', g: { pri: pri, sec: sec, Ip: Ip, Z: Zt } },
      [ratio, 'Find the secondary current: ' + num(Ip) + ' ' + DIV + ' ' + num(k) + ' = ' + trim(Is, 4) + ' A.', 'Use the rule VA = I² ' + TIMES + ' Z.', 'Square the current: ' + trim(Is, 4) + '² = ' + trim(Is * Is, 4) + '.',
        'Multiply: ' + trim(Is * Is, 4) + ' ' + TIMES + ' ' + num(Zt) + ' = ' + num(Is * Is * Zt, 2) + ' VA.']);
  });

  // Module 10: machines and drives.
  function nsLines(f, P) {
    return ['Use the rule N_s = 120 ' + TIMES + ' f ' + DIV + ' P.', 'Multiply: 120 ' + TIMES + ' ' + f + ' = ' + (120 * f) + '.', 'Divide by the poles: ' + (120 * f) + ' ' + DIV + ' ' + P + ' = ' + trim(120 * f / P, 3) + ' rpm.'];
  }
  // A nameplate speed a little below synchronous: P poles at f Hz, slip 1.5% to 6%, to the nearest 5 rpm.
  function plate(R, f, P) { var Ns = 120 * f / P, s = R.int(15, 60) / 1000; return Math.round(Ns * (1 - s) / 5) * 5; }
  function plateLines(f, N, P) {
    return ['Use the rule P = 120 ' + TIMES + ' f ' + DIV + ' N_s, with the nameplate speed for a first try: 120 ' + TIMES + ' ' + f + ' ' + DIV + ' ' + N + ' = ' + num(120 * f / N, 2) + '.',
      'A motor runs a little below its synchronous speed, and poles come in pairs, so take the even number just below: ' + P + ' poles.',
      'Check: N_s = 120 ' + TIMES + ' ' + f + ' ' + DIV + ' ' + P + ' = ' + trim(120 * f / P, 3) + ' rpm, just above ' + N + ' rpm.'];
  }
  skill('ee-mach', 'ee-sync-speed', 'Synchronous speed and poles', { calc: true, hint: formula('N_s = 120 ' + TIMES + ' f ' + DIV + ' P, in rpm, with P the number of poles.  Turned round: P = 120 ' + TIMES + ' f ' + DIV + ' N_s.  A motor runs a little below N_s') }, function (L, R) {
    var f = R.pick([50, 60]), P = R.pick([2, 4, 6, 8, 10, 12]), Ns = 120 * f / P, N;
    if (L === 1) {
      if (R.bool()) return number('An induction motor has ' + P + ' poles and runs on a ' + f + ' Hz supply. Find its synchronous speed.', Ns, { dp: 3, unit: 'rpm', v: 'Ns', g: { f: f, P: P } }, nsLines(f, P));
      return number('A ' + f + ' Hz motor has a synchronous speed of ' + trim(Ns, 3) + ' rpm. How many poles has it?', P, { unit: 'poles', v: 'P', g: { f: f, Ns: Ns } },
        ['Turn the rule round: P = 120 ' + TIMES + ' f ' + DIV + ' N_s.', 'Multiply: 120 ' + TIMES + ' ' + f + ' = ' + (120 * f) + '.', 'Divide: ' + (120 * f) + ' ' + DIV + ' ' + trim(Ns, 3) + ' = ' + P + ' poles.']);
    }
    P = R.pick([2, 4, 6, 8]); Ns = 120 * f / P; N = plate(R, f, P);
    var said = 'A ' + f + ' Hz induction motor\'s nameplate gives its full-load speed as ' + N + ' rpm.';
    if (L === 2) {
      if (R.bool()) return number(said + ' How many poles has it?', P, { unit: 'poles', v: 'plateP', g: { f: f, N: N } }, plateLines(f, N, P));
      return number(said + ' Find its synchronous speed.', Ns, { dp: 3, unit: 'rpm', v: 'plateNs', g: { f: f, N: N } }, plateLines(f, N, P));
    }
    if (R.bool()) {
      var w = 2 * Math.PI * Ns / 60;
      return number(said + ' Find its synchronous speed in rad/s.' + dpNote(1), w, { dp: 1, unit: 'rad/s', v: 'rad', g: { f: f, N: N } },
        plateLines(f, N, P).concat(['One turn is 2' + PI + ' radians and a minute is 60 s: ω = 2' + PI + ' ' + TIMES + ' ' + trim(Ns, 3) + ' ' + DIV + ' 60 = ' + num(w, 1) + ' rad/s.']));
    }
    var f2 = f === 50 ? 60 : 50, Ns2 = 120 * f2 / P;
    return number(said + ' Find its synchronous speed on a ' + f2 + ' Hz supply.', Ns2, { dp: 3, unit: 'rpm', v: 'move', g: { f: f, N: N, f2: f2 } },
      plateLines(f, N, P).concat(['The poles stay the same on the new supply. Use N_s = 120 ' + TIMES + ' f ' + DIV + ' P again: 120 ' + TIMES + ' ' + f2 + ' ' + DIV + ' ' + P + ' = ' + trim(Ns2, 3) + ' rpm.']));
  });
  skill('ee-mach', 'ee-slip', 'Slip and rotor frequency', { calc: true, hint: formula('s = (N_s ' + MINUS + ' N) ' + DIV + ' N_s, times 100 for a percentage.  Rotor frequency f_r = s ' + TIMES + ' f, with s as a decimal.  Speed N = N_s ' + TIMES + ' (1 ' + MINUS + ' s)') }, function (L, R) {
    var f = R.pick([50, 60]), P = R.pick([2, 4, 6, 8]), Ns = 120 * f / P, sp = R.int(15, 70) / 10, N = Math.round(Ns * (1 - sp / 100)), s = (Ns - N) / Ns;
    var sLines = function (Ns, N) {
      var d = Ns - N, s = d / Ns;
      return ['Find how far the rotor falls behind the field: N_s ' + MINUS + ' N = ' + trim(Ns, 3) + ' ' + MINUS + ' ' + N + ' = ' + trim(d, 3) + ' rpm.', 'Divide by N_s: s = ' + trim(d, 3) + ' ' + DIV + ' ' + trim(Ns, 3) + ' = ' + trim(s, 6) + '.'];
    };
    if (L === 1) return number('An induction motor\'s field turns at ' + trim(Ns, 3) + ' rpm and its rotor at ' + N + ' rpm. Find the slip as a percentage.' + dpNote(2), s * 100, { dp: 2, unit: '%', v: 's', g: { Ns: Ns, N: N } },
      sLines(Ns, N).concat(['As a percentage: ' + trim(s, 6) + ' ' + TIMES + ' 100 = ' + num(s * 100, 2) + '%.']));
    var said = an(P + '-pole') + ' induction motor runs at ' + N + ' rpm on a ' + f + ' Hz supply.';
    if (L === 2) {
      if (R.bool()) return number(said + ' Find its slip as a percentage.' + dpNote(2), s * 100, { dp: 2, unit: '%', v: 's2', g: { f: f, P: P, N: N } },
        nsLines(f, P).concat(sLines(Ns, N), ['As a percentage: ' + trim(s, 6) + ' ' + TIMES + ' 100 = ' + num(s * 100, 2) + '%.']));
      return number(said + ' Find the frequency of the current in its rotor.' + dpNote(2), s * f, { dp: 2, unit: 'Hz', v: 'fr', g: { f: f, P: P, N: N } },
        nsLines(f, P).concat(sLines(Ns, N), ['Use the rule f_r = s ' + TIMES + ' f: ' + trim(s, 6) + ' ' + TIMES + ' ' + f + ' = ' + num(s * f, 2) + ' Hz.']));
    }
    if (R.bool()) {
      var sp3 = R.int(10, 80) / 10, s3 = sp3 / 100, N3 = Ns * (1 - s3);
      return number(an(P + '-pole') + ' induction motor on a ' + f + ' Hz supply runs with ' + num(sp3) + '% slip. Find its speed.' + dpNote(1), N3, { dp: 1, unit: 'rpm', v: 'N', g: { f: f, P: P, sp: sp3 } },
        nsLines(f, P).concat(['Write the slip as a decimal: ' + num(sp3) + ' ' + DIV + ' 100 = ' + num(s3) + '.', 'Use the rule N = N_s ' + TIMES + ' (1 ' + MINUS + ' s): ' + trim(Ns, 3) + ' ' + TIMES + ' (1 ' + MINUS + ' ' + num(s3) + ') = ' + trim(Ns, 3) + ' ' + TIMES + ' ' + num(1 - s3) + ' = ' + num(N3, 1) + ' rpm.']));
    }
    var fr = R.int(5, 40) / 10, s4 = fr / f, N4 = Ns * (1 - s4);
    return number('The rotor current of ' + an(P + '-pole', true) + ' induction motor on a ' + f + ' Hz supply has a frequency of ' + num(fr) + ' Hz. Find the motor\'s speed.' + dpNote(1), N4, { dp: 1, unit: 'rpm', v: 'Nfr', g: { f: f, P: P, fr: fr } },
      ['Turn the rule f_r = s ' + TIMES + ' f round: s = f_r ' + DIV + ' f = ' + num(fr) + ' ' + DIV + ' ' + f + ' = ' + trim(s4, 6) + '.'].concat(nsLines(f, P),
        ['Use the rule N = N_s ' + TIMES + ' (1 ' + MINUS + ' s): ' + trim(Ns, 3) + ' ' + TIMES + ' (1 ' + MINUS + ' ' + trim(s4, 6) + ') = ' + num(N4, 1) + ' rpm.']));
  });
  skill('ee-mach', 'ee-starting', 'DOL and star-delta starting', { calc: true, keys: [MINUS], hint: rule('Star-delta: at the start each winding gets V_L ' + DIV + ' ' + ROOT + '3 instead of V_L, so the starting current and the starting torque both fall to a third of DOL\'s.  Full-load current I = P ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' cos ' + PHI + ').') }, function (L, R) {
    var k = R.pick([5, 6, 6.5, 7, 7.5, 8]), third = 'Star-delta cuts the starting current to a third of DOL\'s, so divide by 3: ';
    if (L === 1) {
      if (R.bool()) {
        var FLC = R.int(4, 120), dol = k * FLC;
        return number('A motor\'s full-load current is ' + FLC + ' A. Started direct on line, it takes ' + num(k) + ' times that. Find its starting current in star-delta.' + dpNote(1), dol / 3, { dp: 1, unit: 'A', v: 'Isd', g: { FLC: FLC, k: k } },
          ['Find the DOL starting current: ' + num(k) + ' ' + TIMES + ' ' + FLC + ' = ' + num(dol) + ' A.', third + num(dol) + ' ' + DIV + ' 3 = ' + num(dol / 3, 1) + ' A.']);
      }
      var T = R.int(8, 18) * 15;
      return number('Started direct on line, a motor gives ' + T + '% of its full-load torque. What starting torque does it give in star-delta, as a percentage of full-load torque?' + dpNote(1), T / 3, { dp: 1, unit: '%', v: 'Tsd', g: { T: T } },
        ['Star-delta cuts the starting torque to a third of DOL\'s too.', 'Divide by 3: ' + T + ' ' + DIV + ' 3 = ' + num(T / 3, 1) + '%.']);
    }
    var V = R.pick([400, 440]), P = R.pick([2.2, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55]), pf = R.pick([0.8, 0.82, 0.85, 0.86, 0.88, 0.9]), W = P * 1000, I = W / (RT3 * V * pf), D = k * I;
    var said = 'A three-phase motor takes ' + num(P) + ' kW from a ' + V + ' V supply at full load, at a power factor of ' + num(pf) + '. Started direct on line, it takes ' + num(k) + ' times its full-load current.';
    var iLines = ['Turn kW into W. Going down a rung, multiply by 1000: ' + num(P) + ' ' + TIMES + ' 1000 = ' + num(W) + ' W.',
      'Use the rule I = P ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' cos ' + PHI + '): I = ' + num(W) + ' ' + DIV + ' (' + num(RT3, 4) + ' ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + num(pf) + ') = ' + trim(I, 3) + ' A.',
      'Find the DOL starting current: ' + num(k) + ' ' + TIMES + ' ' + trim(I, 3) + ' = ' + trim(D, 3) + ' A.'];
    if (L === 2) return number(said + ' Find its starting current in star-delta.' + dpNote(1), D / 3, { dp: 1, unit: 'A', v: 'Isd3', g: { P: P, V: V, pf: pf, k: k } },
      iLines.concat([third + trim(D, 3) + ' ' + DIV + ' 3 = ' + num(D / 3, 1) + ' A.']));
    if (R.bool()) return number(said + ' By how many amps does a star-delta starter cut its starting current?' + dpNote(1), D * 2 / 3, { dp: 1, unit: 'A', v: 'cut', g: { P: P, V: V, pf: pf, k: k } },
      iLines.concat([third + trim(D, 3) + ' ' + DIV + ' 3 = ' + trim(D / 3, 3) + ' A.', 'Take one from the other: ' + trim(D, 3) + ' ' + MINUS + ' ' + trim(D / 3, 3) + ' = ' + num(D * 2 / 3, 1) + ' A.']));
    var Td = R.int(8, 18) * 15, Tl = R.int(2, 16) * 5, m = Td / 3 - Tl;
    return number('Direct on line, a motor gives ' + Td + '% of its full-load torque at the start. Its load needs ' + Tl + '% of full-load torque to break away. In star-delta, by how many percentage points does the starting torque beat the load? Give a negative answer if it falls short.' + dpNote(1), m,
      { dp: 1, unit: '%', v: 'margin', g: { Td: Td, Tl: Tl } },
      ['Star-delta cuts the starting torque to a third of DOL\'s: ' + Td + ' ' + DIV + ' 3 = ' + trim(Td / 3, 3) + '%.', 'Take away what the load needs: ' + trim(Td / 3, 3) + ' ' + MINUS + ' ' + Tl + ' = ' + num(m, 1) + '%.',
        m >= 0 ? 'Positive, so star-delta can start it.' : 'Negative, so star-delta cannot start it. It needs DOL, a soft starter set higher, or a drive.']);
  });
  skill('ee-mach', 'ee-vf', 'V/f control in a drive', { calc: true, hint: formula('V ' + DIV + ' f stays the same, so V_2 = (V_1 ' + DIV + ' f_1) ' + TIMES + ' f_2: find the volts per hertz, then multiply.  N_s = 120 ' + TIMES + ' f ' + DIV + ' P.  Above rated frequency the volts stay at rating, so the flux falls as f_1 ' + DIV + ' f_2') }, function (L, R) {
    var M = R.pick([[400, 50], [440, 60], [415, 50], [380, 50], [460, 60], [230, 50]]), Vr = M[0], fr = M[1], vh = Vr / fr, P = R.pick([2, 4, 6, 8]);
    var vhLine = 'Find the volts per hertz: ' + Vr + ' ' + DIV + ' ' + fr + ' = ' + trim(vh, 4) + ' V/Hz.';
    var said = 'A drive feeds ' + an(Vr + ' V', true) + ', ' + fr + ' Hz motor, keeping V ' + DIV + ' f constant.';
    var f2;
    if (L === 1) {
      f2 = R.int(4, fr / 2.5 - 1) * 2.5;
      if (R.bool()) return number(said + ' What voltage does it give at ' + num(f2) + ' Hz?' + dpNote(1), vh * f2, { dp: 1, unit: 'V', v: 'V', g: { V: Vr, f: fr, f2: f2 } },
        [vhLine, 'Keep it the same at the new frequency: V = ' + trim(vh, 4) + ' ' + TIMES + ' ' + num(f2) + ' = ' + num(vh * f2, 1) + ' V.']);
      var V2 = R.int(4, Vr / 10 - 1) * 10;
      return number(said + ' At what frequency does it give ' + V2 + ' V?' + dpNote(1), V2 / vh, { dp: 1, unit: 'Hz', v: 'f', g: { V: Vr, f: fr, V2: V2 } },
        [vhLine, 'Divide the voltage by it: f = ' + V2 + ' ' + DIV + ' ' + trim(vh, 4) + ' = ' + num(V2 / vh, 1) + ' Hz.']);
    }
    var motor = 'A drive feeds ' + an(P + '-pole, ' + Vr + ' V', true) + ', ' + fr + ' Hz motor, keeping V ' + DIV + ' f constant.';
    if (L === 2) {
      f2 = R.int(4, fr / 2.5 - 1) * 2.5;
      if (R.bool()) return number(motor + ' Find the synchronous speed when it is set to ' + num(f2) + ' Hz.' + dpNote(1), 120 * f2 / P, { dp: 1, unit: 'rpm', v: 'Ns', g: { P: P, f2: f2 } }, ['Use the rule N_s = 120 ' + TIMES + ' f ' + DIV + ' P.', 'Multiply: 120 ' + TIMES + ' ' + num(f2) + ' = ' + num(120 * f2) + '.', 'Divide by the poles: ' + num(120 * f2) + ' ' + DIV + ' ' + P + ' = ' + num(120 * f2 / P, 1) + ' rpm.']);
      var Nt = R.int(4, Math.floor(120 * fr / P / 50) - 1) * 50, ft = Nt * P / 120;
      return number(motor + ' What voltage does it give to make the synchronous speed ' + Nt + ' rpm?' + dpNote(1), vh * ft, { dp: 1, unit: 'V', v: 'VNs', g: { V: Vr, f: fr, P: P, Ns: Nt } },
        ['Turn N_s = 120 ' + TIMES + ' f ' + DIV + ' P round: f = N_s ' + TIMES + ' P ' + DIV + ' 120 = ' + Nt + ' ' + TIMES + ' ' + P + ' ' + DIV + ' 120 = ' + trim(ft, 4) + ' Hz.', vhLine,
          'Multiply: V = ' + trim(vh, 4) + ' ' + TIMES + ' ' + trim(ft, 4) + ' = ' + num(vh * ft, 1) + ' V.']);
    }
    if (R.bool()) {
      f2 = fr + R.int(1, 8) * 5;
      return number('A drive runs ' + an(Vr + ' V', true) + ', ' + fr + ' Hz motor above its rated speed, at ' + f2 + ' Hz. Above ' + fr + ' Hz the drive cannot raise the voltage past ' + Vr + ' V. What percentage of its rated flux does the motor have at ' + f2 + ' Hz?' + dpNote(1), fr / f2 * 100,
        { dp: 1, unit: '%', v: 'weak', g: { f: fr, f2: f2 } },
        ['The flux follows V ' + DIV + ' f. The volts stay at ' + Vr + ' V while the frequency rises, so the flux falls.', 'Use the rule flux = f_1 ' + DIV + ' f_2 of rated: ' + fr + ' ' + DIV + ' ' + f2 + ' = ' + trim(fr / f2, 4) + '.',
          'As a percentage: ' + trim(fr / f2, 4) + ' ' + TIMES + ' 100 = ' + num(fr / f2 * 100, 1) + '%.', 'Less flux means less torque for each amp, so the motor gives less torque up here.']);
    }
    var V3 = R.int(4, Vr / 10 - 1) * 10, f3 = V3 / vh, N3 = 120 * f3 / P;
    return number(motor + ' It is giving ' + V3 + ' V. Find the synchronous speed.' + dpNote(1), N3, { dp: 1, unit: 'rpm', v: 'NsV', g: { V: Vr, f: fr, P: P, V2: V3 } },
      [vhLine, 'Divide the voltage by it: f = ' + V3 + ' ' + DIV + ' ' + trim(vh, 4) + ' = ' + trim(f3, 4) + ' Hz.', 'Use the rule N_s = 120 ' + TIMES + ' f ' + DIV + ' P: 120 ' + TIMES + ' ' + trim(f3, 4) + ' ' + DIV + ' ' + P + ' = ' + num(N3, 1) + ' rpm.']);
  });
  skill('ee-mach', 'ee-dc-motor', 'DC motor: back-EMF and speed', { calc: true, hint: formula('E = V ' + MINUS + ' I_a ' + TIMES + ' R_a.  With the field held constant, speed is in proportion to the back-EMF: N_2 = N_1 ' + TIMES + ' E_2 ' + DIV + ' E_1.  At standstill E = 0, so I = V ' + DIV + ' R_a') }, function (L, R) {
    var V = R.pick([24, 48, 110, 220, 250]), Ra = R.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), Ia, E;
    if (V <= 48) Ra = R.pick([0.05, 0.08, 0.1, 0.15, 0.2]);
    var Imax = Math.floor(V * 0.12 / Ra);
    var drop = function (I) { return 'Cover V in the triangle. I and R sit side by side, so multiply: the drop in the armature is ' + num(I) + ' ' + TIMES + ' ' + num(Ra) + ' = ' + trim(I * Ra, 4) + ' V.'; };
    var said = 'A DC motor on ' + an(V + ' V', true) + ' supply has an armature resistance of ' + num(Ra) + ' ' + OHM + '.';
    if (L === 1) {
      Ia = R.int(Math.max(2, Math.floor(Imax / 4)), Math.max(3, Imax)); E = V - Ia * Ra;
      if (R.bool()) return number(said + ' Its armature takes ' + Ia + ' A. Find its back-EMF.', E, { dp: 2, unit: 'V', v: 'E', g: { V: V, Ra: Ra, Ia: Ia } },
        [drop(Ia), 'Use the rule E = V ' + MINUS + ' I_a ' + TIMES + ' R_a: E = ' + V + ' ' + MINUS + ' ' + trim(Ia * Ra, 4) + ' = ' + trim(E, 4) + ' V.']);
      return number(said + ' Its back-EMF is ' + trim(E, 4) + ' V. Find its armature current.' + dpNote(1), Ia, { dp: 1, unit: 'A', v: 'Ia', g: { V: V, Ra: Ra, E: round(E, 4) } },
        ['The armature resistance has the difference across it: ' + V + ' ' + MINUS + ' ' + trim(E, 4) + ' = ' + trim(V - E, 4) + ' V.', 'Cover I in the triangle. V sits over R, so divide: I_a = ' + trim(V - E, 4) + ' ' + DIV + ' ' + num(Ra) + ' = ' + num(Ia, 1) + ' A.']);
    }
    if (L === 2) {
      var I1 = R.int(Math.max(2, Math.floor(Imax / 3)), Math.max(3, Imax)), I2, N1 = R.int(20, 60) * 50;
      do { I2 = R.int(Math.max(1, Math.floor(Imax / 5)), Math.max(3, Imax)); } while (I2 === I1);
      var E1 = V - I1 * Ra, E2 = V - I2 * Ra, N2 = N1 * E2 / E1;
      return number('A shunt DC motor on ' + an(V + ' V', true) + ' supply, with an armature resistance of ' + num(Ra) + ' ' + OHM + ', runs at ' + N1 + ' rpm with an armature current of ' + I1 + ' A. The load changes and the armature current becomes ' + I2 + ' A, with the field the same. Find the new speed.' + dpNote(0).replace('0 decimal places', 'the nearest rpm'),
        N2, { dp: 0, unit: 'rpm', v: 'N2', g: { V: V, Ra: Ra, I1: I1, I2: I2, N1: N1 } },
        ['Back-EMF before: E_1 = ' + V + ' ' + MINUS + ' ' + I1 + ' ' + TIMES + ' ' + num(Ra) + ' = ' + trim(E1, 4) + ' V.', 'Back-EMF after: E_2 = ' + V + ' ' + MINUS + ' ' + I2 + ' ' + TIMES + ' ' + num(Ra) + ' = ' + trim(E2, 4) + ' V.',
          'Use the rule N_2 = N_1 ' + TIMES + ' E_2 ' + DIV + ' E_1: ' + N1 + ' ' + TIMES + ' ' + trim(E2, 4) + ' ' + DIV + ' ' + trim(E1, 4) + ' = ' + whole(N2, 'rpm')]);
    }
    var Ist = V / Ra;
    if (R.bool()) return number(said + ' What current would it take if switched straight on at standstill?' + dpNote(1), Ist, { dp: 1, unit: 'A', v: 'start', g: { V: V, Ra: Ra } },
      ['At standstill the armature is not turning, so there is no back-EMF: E = 0.', 'The whole supply is across R_a. ' + ohmR(V, Ra, 'I', Ist, 1), 'That is why a DC motor needs a starting resistor.']);
    var FL = R.int(Math.max(4, Math.floor(Imax / 2)), Math.max(5, Imax)), lim = R.pick([1.5, 2, 2.5]), Il = lim * FL, Rt = V / Il, Rs = Rt - Ra;
    return number(said + ' Its full-load armature current is ' + FL + ' A. What starting resistor holds the current at standstill to ' + num(lim) + ' times full load?' + dpNote(3), Rs, { dp: 3, unit: OHM, v: 'Rs', g: { V: V, Ra: Ra, FL: FL, k: lim } },
      ['Find the current allowed: ' + num(lim) + ' ' + TIMES + ' ' + FL + ' = ' + num(Il) + ' A.', 'At standstill there is no back-EMF, so the whole supply is across the resistances.',
        'Cover R in the triangle. V sits over I, so divide: the total resistance = ' + V + ' ' + DIV + ' ' + num(Il) + ' = ' + trim(Rt, 4) + ' ' + OHM + '.', 'Take away the armature\'s own: ' + trim(Rt, 4) + ' ' + MINUS + ' ' + num(Ra) + ' = ' + num(Rs, 3) + ' ' + OHM + '.']);
  });
  skill('ee-mach', 'ee-alternator', 'Alternator frequency and speed', { calc: true, hint: formula('f = P ' + TIMES + ' N ' + DIV + ' 120, with P the number of poles and N in rpm.  Turned round: N = 120 ' + TIMES + ' f ' + DIV + ' P.  A synchroscope turns once for each cycle of difference: T = 1 ' + DIV + ' (f_in ' + MINUS + ' f_bus)') }, function (L, R) {
    var P = R.pick([2, 4, 6, 8, 10, 12, 16, 20]), fb = R.pick([50, 60]), Nsync = 120 * fb / P, N;
    var fLines = function (P, N) { return ['Use the rule f = P ' + TIMES + ' N ' + DIV + ' 120.', 'Multiply: ' + P + ' ' + TIMES + ' ' + N + ' = ' + (P * N) + '.', 'Divide by 120: ' + (P * N) + ' ' + DIV + ' 120 = ' + trim(P * N / 120, 3) + ' Hz.']; };
    if (L === 1) {
      N = Math.round(Nsync * (1 + R.int(-4, 4) / 100));
      var f1 = P * N / 120;
      return number(an(P + '-pole') + ' alternator is driven at ' + N + ' rpm. Find the frequency it gives.' + (places(f1, 3) > 2 ? dpNote(2) : ''), f1, { dp: places(f1, 3) > 2 ? 2 : null, unit: 'Hz', v: 'f', g: { P: P, N: N } },
        fLines(P, N).map(function (x, i) { return i === 2 && places(f1, 3) > 2 ? x.replace(/= [\d.]+ Hz\./, '= ' + num(f1, 2) + ' Hz.') : x; }));
    }
    if (L === 2) {
      if (R.bool()) return number('A diesel engine drives ' + an(P + '-pole', true) + ' alternator. At what speed must it run to give ' + fb + ' Hz?' + (places(Nsync, 3) > 1 ? dpNote(1) : ''), Nsync, { dp: places(Nsync, 3) > 1 ? 1 : null, unit: 'rpm', v: 'N', g: { P: P, f: fb } },
        ['Turn the rule round: N = 120 ' + TIMES + ' f ' + DIV + ' P.', 'Multiply: 120 ' + TIMES + ' ' + fb + ' = ' + (120 * fb) + '.', 'Divide by the poles: ' + (120 * fb) + ' ' + DIV + ' ' + P + ' = ' + num(Nsync, places(Nsync, 3) > 1 ? 1 : null) + ' rpm.']);
      P = R.pick([2, 4, 6, 8, 10, 12, 16, 20]); Nsync = 120 * fb / P;
      return number('An alternator gives ' + fb + ' Hz when driven at ' + trim(Nsync, 3) + ' rpm. How many poles has it?', P, { unit: 'poles', v: 'P', g: { f: fb, N: Nsync } },
        ['Turn the rule round: P = 120 ' + TIMES + ' f ' + DIV + ' N.', 'Multiply: 120 ' + TIMES + ' ' + fb + ' = ' + (120 * fb) + '.', 'Divide: ' + (120 * fb) + ' ' + DIV + ' ' + trim(Nsync, 3) + ' = ' + P + ' poles.']);
    }
    P = R.pick([2, 4, 6, 8]); Nsync = 120 * fb / P;
    var d; do { d = R.int(-30, 30); } while (Math.abs(d) < 3);
    N = Nsync + d * (P <= 4 ? 1 : 0.5); N = Math.round(N);
    var fi = P * N / 120, df = Math.abs(fi - fb);
    if (df < 1e-9) { N += 2; fi = P * N / 120; df = Math.abs(fi - fb); }
    var said = 'An incoming ' + P + '-pole alternator runs at ' + N + ' rpm while it is being synchronised to a ' + fb + ' Hz busbar.';
    var common = fLines(P, N).map(function (x, i) { return i === 2 ? x.replace(/= [\d.]+ Hz\./, '= ' + trim(fi, 4) + ' Hz.') : x; })
      .concat(['Find the difference from the busbar: ' + (fi > fb ? trim(fi, 4) + ' ' + MINUS + ' ' + fb : fb + ' ' + MINUS + ' ' + trim(fi, 4)) + ' = ' + trim(df, 4) + ' Hz.']);
    if (R.bool()) return number(said + ' By how many hertz does its frequency differ from the busbar\'s?' + dpNote(3), df, { dp: 3, unit: 'Hz', v: 'df', g: { P: P, N: N, f: fb } },
      common.slice(0, 3).concat([common[3].replace(/= [\d.]+ Hz\.$/, '= ' + num(df, 3) + ' Hz.'), fi > fb ? 'It runs fast, so the synchroscope turns clockwise.' : 'It runs slow, so the synchroscope turns anticlockwise.']));
    return number(said + ' How many seconds does the synchroscope take to turn once?' + dpNote(2), 1 / df, { dp: 2, unit: 's', v: 'beat', g: { P: P, N: N, f: fb } },
      common.concat(['The synchroscope turns once for each cycle of difference. Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' ' + trim(df, 4) + ' = ' + num(1 / df, 2) + ' s.']));
  });

  // Module 11: power electronics.
  skill('ee-pe', 'ee-zener', 'Zener regulator: the series resistor', { calc: true, hint: formula('The resistor drops V_in ' + MINUS + ' V_z, so R = (V_in ' + MINUS + ' V_z) ' + DIV + ' I by the VIR triangle.  The resistor\'s current I = I_z + I_load.  The Zener\'s power P = V_z ' + TIMES + ' I_z, by the triangle') }, function (L, R) {
    var Vin = R.pick([9, 12, 15, 18, 24, 30]), Vz;
    do { Vz = R.pick([3.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1, 10, 12, 15]); } while (Vz > Vin - 2.5);
    var Vr = Vin - Vz, dropLine = 'The resistor drops the difference: ' + num(Vin) + ' ' + MINUS + ' ' + num(Vz) + ' = ' + trim(Vr, 3) + ' V.';
    var said = 'A ' + num(Vz) + ' V Zener diode and a series resistor run from ' + an(Vin + ' V', true) + ' supply.';
    var I, IL, Iz, Rr;
    var iLine = function (I) { return 'Cover I in the triangle. V sits over R, so divide: I = ' + trim(Vr, 3) + ' ' + DIV + ' ' + Rr + ' = ' + sig(I, 6) + ' A.'; };
    if (L === 1) {
      I = R.pick([5, 10, 15, 20, 25, 30, 40, 50]);
      if (R.bool()) return number(said + ' With no load, the resistor must pass ' + I + ' mA. Find its resistance.' + dpNote(1), Vr / (I / 1000), { dp: 1, unit: OHM, v: 'R', g: { Vin: Vin, Vz: Vz, I: I } },
        [dropLine, up(I, 'mA', 'A'), 'Cover R in the triangle. V sits over I, so divide: R = ' + trim(Vr, 3) + ' ' + DIV + ' ' + num(I / 1000) + ' = ' + num(Vr / (I / 1000), 1) + ' ' + OHM + '.']);
      Rr = R.pick([100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680]);
      return number(said + ' The resistor is ' + Rr + ' ' + OHM + ' and there is no load. Find the current through the Zener, in mA.' + dpNote(1), Vr / Rr * 1000, { dp: 1, unit: 'mA', v: 'I', g: { Vin: Vin, Vz: Vz, R: Rr } },
        [dropLine, iLine(Vr / Rr), 'With no load, all of it goes through the Zener.', down(Vr / Rr, 'A', 'mA', 1)]);
    }
    IL = R.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 80]); Iz = R.pick([5, 8, 10, 12, 15, 20]);
    if (L === 2) {
      I = IL + Iz;
      if (R.bool()) return number(said + ' The load takes ' + IL + ' mA, and the Zener should keep ' + Iz + ' mA for itself. Find the series resistance.' + dpNote(1), Vr / (I / 1000), { dp: 1, unit: OHM, v: 'R2', g: { Vin: Vin, Vz: Vz, IL: IL, Iz: Iz } },
        ['The resistor carries both: I = ' + Iz + ' + ' + IL + ' = ' + I + ' mA.', dropLine, up(I, 'mA', 'A'), 'Cover R in the triangle. V sits over I, so divide: R = ' + trim(Vr, 3) + ' ' + DIV + ' ' + num(I / 1000) + ' = ' + num(Vr / (I / 1000), 1) + ' ' + OHM + '.']);
      do { Rr = R.pick([47, 56, 68, 82, 100, 120, 150, 180, 220, 270, 330]); I = Vr / Rr * 1000; } while (I < 12);
      IL = Math.round(I * R.int(2, 8) / 10);
      return number(said + ' The resistor is ' + Rr + ' ' + OHM + ' and the load takes ' + IL + ' mA. Find the Zener\'s current, in mA.' + dpNote(1), I - IL, { dp: 1, unit: 'mA', v: 'Iz', g: { Vin: Vin, Vz: Vz, R: Rr, IL: IL } },
        [dropLine, iLine(I / 1000), down(I / 1000, 'A', 'mA'), 'The load takes its share, and the Zener the rest: I_z = ' + sig(I, 6) + ' ' + MINUS + ' ' + IL + ' = ' + num(I - IL, 1) + ' mA.']);
    }
    do { Rr = R.pick([47, 56, 68, 82, 100, 120, 150, 180, 220]); I = Vr / Rr * 1000; } while (I < 12);
    IL = Math.round(I * R.int(2, 8) / 10);
    var IzA = (I - IL) / 1000;
    if (R.bool()) return number(said + ' The resistor is ' + Rr + ' ' + OHM + ' and the load takes ' + IL + ' mA. Find the power in the Zener, in mW.' + dpNote(1), Vz * IzA * 1000, { dp: 1, unit: 'mW', v: 'Pz', g: { Vin: Vin, Vz: Vz, R: Rr, IL: IL } },
      [dropLine, iLine(I / 1000), down(I / 1000, 'A', 'mA'), 'The Zener takes what the load leaves: I_z = ' + sig(I, 6) + ' ' + MINUS + ' ' + IL + ' = ' + sig(I - IL, 6) + ' mA.',
        'Cover P in the triangle. V and I sit side by side, so multiply: P = ' + num(Vz) + ' ' + TIMES + ' ' + sig(I - IL, 6) + ' = ' + num(Vz * (I - IL), 1) + ' mW.']);
    return number(said + ' The resistor is ' + Rr + ' ' + OHM + '. The load is unplugged. Find the power in the Zener now, in mW.' + dpNote(1), Vz * I, { dp: 1, unit: 'mW', v: 'Poff', g: { Vin: Vin, Vz: Vz, R: Rr } },
      [dropLine, iLine(I / 1000), down(I / 1000, 'A', 'mA'), 'With the load unplugged, the Zener takes all of it. This is its worst case.',
        'Cover P in the triangle. V and I sit side by side, so multiply: P = ' + num(Vz) + ' ' + TIMES + ' ' + sig(I, 6) + ' = ' + num(Vz * I, 1) + ' mW.']);
  });
  skill('ee-pe', 'ee-switch-loss', 'Switch losses: hard on, hard off', { calc: true, hint: formula('Loss in a switch = the volts across it ' + TIMES + ' the amps through it, by the triangle: P = V ' + TIMES + ' I.  Hard off: no current, so no loss.  A linear regulator drops V_in ' + MINUS + ' V_out at the full load current') }, function (L, R) {
    var DEV = [['A MOSFET', [0.05, 0.1, 0.15, 0.2, 0.3]], ['An IGBT', [1.5, 1.8, 2, 2.2, 2.5]], ['A saturated transistor', [0.1, 0.2, 0.3]], ['A thyristor', [1, 1.2, 1.5, 1.8]]];
    var d = R.pick(DEV), Vs = R.pick(d[1]), I = R.int(2, 60), P = Vs * I;
    var pLine = function (V, I, P, dp) { return 'Cover P in the triangle. V and I sit side by side, so multiply: P = ' + num(V) + ' ' + TIMES + ' ' + trim(I, 4) + ' = ' + (dp == null ? trim(P, 4) : num(P, dp)) + ' W.'; };
    if (L === 1) return number(d[0] + ' switched hard on has ' + num(Vs) + ' V across it while it carries ' + I + ' A. Find the power it loses as heat.' + dpNote(2), P, { dp: 2, unit: 'W', v: 'on', g: { V: Vs, I: I } },
      [pLine(Vs, I, P, 2), 'Hard on, the volts across it are tiny, so the loss is small for the power it switches.']);
    if (L === 2) {
      if (R.bool()) {
        var mO = R.pick([5, 8, 10, 15, 20, 25, 40, 50, 80, 100]), Ro = mO / 1000, Vd = I * Ro;
        return number('A MOSFET switched hard on has an on-resistance of ' + mO + ' m' + OHM + '. It carries ' + I + ' A. Find the power it loses.' + dpNote(2), Vd * I, { dp: 2, unit: 'W', v: 'Ron', g: { R: mO, I: I } },
          [up(mO, 'm' + OHM, OHM), 'Cover V in the triangle. I and R sit side by side, so multiply: V = ' + I + ' ' + TIMES + ' ' + num(Ro) + ' = ' + trim(Vd, 4) + ' V across it.', pLine(Vd, I, Vd * I, 2)]);
      }
      var D = R.int(1, 9) * 10;
      return number(d[0] + ' is on for ' + D + '% of each cycle, with ' + num(Vs) + ' V across it at ' + I + ' A, and hard off the rest of the time. Ignoring the moments of switching, find its average loss.' + dpNote(2), P * D / 100,
        { dp: 2, unit: 'W', v: 'avg', g: { V: Vs, I: I, D: D } },
        ['When on: ' + pLine(Vs, I, P).charAt(0).toLowerCase() + pLine(Vs, I, P).slice(1), 'When hard off there is no current, so no loss: 0 W.', 'It is on ' + D + '% of the time: ' + num(D / 100) + ' ' + TIMES + ' ' + trim(P, 4) + ' = ' + num(P * D / 100, 2) + ' W.']);
    }
    var Vin = R.pick([12, 24, 30, 48]), Vo, Io = R.int(1, 10) / 2;
    do { Vo = R.pick([3.3, 5, 9, 12, 15, 24]); } while (Vo >= Vin - 2);
    var lin = (Vin - Vo) * Io, said = 'A ' + Vin + ' V DC supply feeds a ' + num(Vo) + ' V, ' + num(Io) + ' A load through a linear regulator.';
    var linLines = ['A linear regulator drops the difference across itself: ' + Vin + ' ' + MINUS + ' ' + num(Vo) + ' = ' + trim(Vin - Vo, 3) + ' V.', 'It carries the whole load current, ' + num(Io) + ' A. ' + pLine(Vin - Vo, Io, lin)];
    var w = R.pick(['linear', 'eff', 'saved']);
    if (w === 'linear') return number(said + ' Find the power the regulator wastes as heat.' + dpNote(2), lin, { dp: 2, unit: 'W', v: 'linear', g: { Vin: Vin, Vo: Vo, Io: Io } }, linLines);
    if (w === 'eff') return number(said + ' Find its efficiency, ignoring its own small supply current.' + dpNote(1), Vo / Vin * 100, { dp: 1, unit: '%', v: 'eff', g: { Vin: Vin, Vo: Vo } },
      ['The same current flows in and out, so the efficiency is just the voltage ratio: V_out ' + DIV + ' V_in.', 'Divide: ' + num(Vo) + ' ' + DIV + ' ' + Vin + ' = ' + trim(Vo / Vin, 4) + '.', 'As a percentage: ' + trim(Vo / Vin, 4) + ' ' + TIMES + ' 100 = ' + num(Vo / Vin * 100, 1) + '%.']);
    var Vsw = R.pick([0.05, 0.1, 0.15, 0.2]), Dd = Vo / Vin, sw = Vsw * Io * Dd;
    return number(said + ' A buck converter replaces it. Its switch has ' + num(Vsw) + ' V across it at ' + num(Io) + ' A when on, is on for ' + num(Dd * 100, 1).replace(/\.0$/, '') + '% of the time, and is hard off the rest. Ignoring its other losses, how many watts does the change save?' + dpNote(2), lin - Vsw * Io * round(Dd, 3),
      { dp: 2, unit: 'W', v: 'saved', g: { Vin: Vin, Vo: Vo, Io: Io, Vsw: Vsw, D: round(Dd, 3) } },
      linLines.concat(['The switch when on: ' + pLine(Vsw, Io, Vsw * Io).charAt(0).toLowerCase() + pLine(Vsw, Io, Vsw * Io).slice(1), 'It is on ' + num(round(Dd, 3) * 100, 1).replace(/\.0$/, '') + '% of the time: ' + num(round(Dd, 3)) + ' ' + TIMES + ' ' + trim(Vsw * Io, 4) + ' = ' + trim(Vsw * Io * round(Dd, 3), 4) + ' W.',
        'Take one from the other: ' + trim(lin, 4) + ' ' + MINUS + ' ' + trim(Vsw * Io * round(Dd, 3), 4) + ' = ' + num(lin - Vsw * Io * round(Dd, 3), 2) + ' W.']));
  });
  skill('ee-pe', 'ee-rectifier', 'Rectifiers and ripple', { calc: true, hint: formula('Average DC: full-wave V_dc = 0.9 ' + TIMES + ' V_rms (0.637 ' + TIMES + ' the peak); half-wave V_dc = 0.45 ' + TIMES + ' V_rms; three-phase bridge V_dc = 1.35 ' + TIMES + ' V_L.  Ripple ' + DELTA + 'V ' + '≈ I ' + DIV + ' (f ' + TIMES + ' C), with f the ripple frequency: the supply frequency for half-wave, twice it for full-wave') }, function (L, R) {
    var V = R.pick([6, 9, 12, 15, 18, 24, 30, 48, 110, 230]), f = R.pick([50, 60]);
    var nod = ', ignoring the diode drops';
    if (L === 1) {
      var w1 = R.pick(['fw', 'hw', 'pk']);
      if (w1 === 'fw') return number('A full-wave bridge rectifier is fed with ' + V + ' V RMS. Find its average DC output voltage' + nod + '.' + dpNote(2), 0.9 * V, { dp: 2, unit: 'V', v: 'fw', g: { V: V } },
        ['Use the rule V_dc = 0.9 ' + TIMES + ' V_rms for full-wave: 0.9 ' + TIMES + ' ' + V + ' = ' + num(0.9 * V, 2) + ' V.']);
      if (w1 === 'hw') return number('A single diode makes a half-wave rectifier from ' + V + ' V RMS. Find its average DC output voltage' + nod + '.' + dpNote(2), 0.45 * V, { dp: 2, unit: 'V', v: 'hw', g: { V: V } },
        ['Use the rule V_dc = 0.45 ' + TIMES + ' V_rms for half-wave: 0.45 ' + TIMES + ' ' + V + ' = ' + num(0.45 * V, 2) + ' V.', 'Half-wave keeps only every other half-cycle, so it gives half of full-wave\'s 0.9.']);
      var pk = R.int(5, 70) * 5;
      return number('A full-wave rectified wave peaks at ' + pk + ' V. Find its average value' + nod + '.' + dpNote(2), 0.637 * pk, { dp: 2, unit: 'V', v: 'pk', g: { pk: pk } },
        ['Use the rule V_dc = 0.637 ' + TIMES + ' V_peak for full-wave: 0.637 ' + TIMES + ' ' + pk + ' = ' + num(0.637 * pk, 2) + ' V.']);
    }
    if (L === 2) {
      var w2 = R.pick(['3ph', 'rf', 'peak']);
      if (w2 === '3ph') {
        var VL = R.pick([380, 400, 415, 440, 460, 690]);
        return number('A drive\'s three-phase bridge rectifier is fed at ' + VL + ' V line to line. Find the average voltage of its DC link' + nod + '.' + dpNote(1), 1.35 * VL, { dp: 1, unit: 'V', v: '3ph', g: { VL: VL } },
          ['Use the rule V_dc = 1.35 ' + TIMES + ' V_L for a three-phase bridge: 1.35 ' + TIMES + ' ' + VL + ' = ' + num(1.35 * VL, 1) + ' V.']);
      }
      if (w2 === 'rf') {
        var kind = R.pick([['a half-wave rectifier', 1, 'one bump each cycle'], ['a full-wave bridge', 2, 'two bumps each cycle, one for each half'], ['a three-phase bridge', 6, 'six bumps each cycle, two for each phase']]);
        return number('What is the ripple frequency of ' + kind[0] + ' on a ' + f + ' Hz supply?', kind[1] * f, { unit: 'Hz', v: 'rf', g: { f: f, k: kind[1] } },
          [kind[0].charAt(0).toUpperCase() + kind[0].slice(1) + ' gives ' + kind[2] + '.', 'Multiply: ' + kind[1] + ' ' + TIMES + ' ' + f + ' = ' + kind[1] * f + ' Hz.']);
      }
      return number('A bridge rectifier and a smoothing capacitor are fed with ' + V + ' V RMS. With no load, the capacitor charges to the peak. Find that voltage' + nod + '.' + dpNote(2), V * Math.SQRT2, { dp: 2, unit: 'V', v: 'peak', g: { V: V } },
        ['The peak is ' + ROOT + '2 times the RMS: V_peak = ' + V + ' ' + TIMES + ' ' + num(Math.SQRT2, 4) + ' = ' + num(V * Math.SQRT2, 2) + ' V.', 'That is more than the 0.9 ' + TIMES + ' ' + V + ' = ' + trim(0.9 * V, 2) + ' V average with no capacitor.']);
    }
    var full = R.bool(), fr = (full ? 2 : 1) * f, C = R.pick([470, 1000, 2200, 3300, 4700, 6800, 10000]), I = R.int(1, 20) / 4;
    var kindS = full ? 'A full-wave bridge' : 'A half-wave rectifier', frLine = full ? 'Full-wave gives two bumps each cycle, so the ripple frequency is 2 ' + TIMES + ' ' + f + ' = ' + fr + ' Hz.' : 'Half-wave gives one bump each cycle, so the ripple frequency is ' + f + ' Hz.';
    var cF = 'Turn ' + MU + 'F into F. Divide by 1 000 000: ' + grouped(num(C)) + ' ' + DIV + ' 1 000 000 = ' + num(C / 1e6) + ' F.';
    if (R.bool()) {
      var dV = I / (fr * C / 1e6);
      return number(kindS + ' on a ' + f + ' Hz supply feeds ' + num(I) + ' A into a ' + grouped(num(C)) + ' ' + MU + 'F smoothing capacitor. Find the ripple voltage.' + dpNote(2), dV, { dp: 2, unit: 'V', v: 'dV', g: { f: f, full: full, C: C, I: I } },
        [frLine, cF, 'Use the rule ' + DELTA + 'V = I ' + DIV + ' (f ' + TIMES + ' C).', 'Multiply the bottom: ' + fr + ' ' + TIMES + ' ' + num(C / 1e6) + ' = ' + trim(fr * C / 1e6, 6) + '.', 'Divide: ' + DELTA + 'V = ' + num(I) + ' ' + DIV + ' ' + trim(fr * C / 1e6, 6) + ' = ' + num(dV, 2) + ' V.']);
    }
    var want = R.pick([0.5, 1, 1.5, 2, 2.5, 3]), Cn = I / (fr * want) * 1e6;
    return number(kindS + ' on a ' + f + ' Hz supply feeds ' + num(I) + ' A. What smoothing capacitance, in ' + MU + 'F, keeps the ripple to ' + num(want) + ' V?' + dpNote(1), Cn, { dp: 1, unit: MU + 'F', v: 'C', g: { f: f, full: full, dV: want, I: I } },
      [frLine, 'Turn the rule round: C = I ' + DIV + ' (f ' + TIMES + ' ' + DELTA + 'V).', 'Multiply the bottom: ' + fr + ' ' + TIMES + ' ' + num(want) + ' = ' + trim(fr * want, 3) + '.', 'Divide: C = ' + num(I) + ' ' + DIV + ' ' + trim(fr * want, 3) + ' = ' + sig(I / (fr * want), 6) + ' F.',
        'Turn F into ' + MU + 'F. Multiply by 1 000 000: ' + num(Cn, 1) + ' ' + MU + 'F.']);
  });
  skill('ee-pe', 'ee-dcdc', 'Buck and boost converters', { calc: true, hint: formula('D is the duty cycle: the fraction of each period the switch is on.  Buck: V_out = D ' + TIMES + ' V_in, by the triangle.  Boost: V_out = V_in ' + DIV + ' (1 ' + MINUS + ' D).  D = t_on ' + DIV + ' T, with T = 1 ' + DIV + ' f') }, function (L, R) {
    var Vin = R.pick([12, 24, 36, 48, 110]), D = R.int(1, 18) * 5, d = D / 100;
    var dLine = 'Write the duty cycle as a decimal: ' + D + ' ' + DIV + ' 100 = ' + num(d) + '.';
    if (L === 1) {
      if (R.bool()) return number('A buck converter runs from ' + Vin + ' V with a duty cycle of ' + D + '%. Find its output voltage.', d * Vin, { dp: 3, unit: 'V', v: 'buck', g: { Vin: Vin, D: D } },
        [dLine, 'Cover V_out in the triangle. D and V_in sit side by side, so multiply: V_out = ' + num(d) + ' ' + TIMES + ' ' + Vin + ' = ' + trim(d * Vin, 3) + ' V.']);
      var Vo; do { Vo = R.pick([3.3, 5, 9, 12, 15, 18, 24]); } while (Vo >= Vin);
      return number('A buck converter must turn ' + Vin + ' V into ' + num(Vo) + ' V. What duty cycle does it need, as a percentage?' + dpNote(1), Vo / Vin * 100, { dp: 1, unit: '%', v: 'Dbuck', g: { Vin: Vin, Vo: Vo } },
        ['Cover D in the triangle. V_out sits over V_in, so divide: D = ' + num(Vo) + ' ' + DIV + ' ' + Vin + ' = ' + trim(Vo / Vin, 4) + '.', 'As a percentage: ' + trim(Vo / Vin, 4) + ' ' + TIMES + ' 100 = ' + num(Vo / Vin * 100, 1) + '%.']);
    }
    var Vb = R.pick([5, 12, 24, 48]);
    if (L === 2) {
      D = R.int(2, 15) * 5; d = D / 100;
      dLine = 'Write the duty cycle as a decimal: ' + D + ' ' + DIV + ' 100 = ' + num(d) + '.';
      if (R.bool()) return number('A boost converter runs from ' + Vb + ' V with a duty cycle of ' + D + '%. Find its output voltage.' + dpNote(2), Vb / (1 - d), { dp: 2, unit: 'V', v: 'boost', g: { Vin: Vb, D: D } },
        [dLine, 'Use the rule V_out = V_in ' + DIV + ' (1 ' + MINUS + ' D).', 'Take D from 1: 1 ' + MINUS + ' ' + num(d) + ' = ' + num(1 - d) + '.', 'Divide: V_out = ' + Vb + ' ' + DIV + ' ' + num(1 - d) + ' = ' + num(Vb / (1 - d), 2) + ' V.']);
      var Vh; do { Vh = R.pick([12, 15, 24, 36, 48, 60, 100, 400]); } while (Vh <= Vb * 1.2 || Vh > Vb * 10);
      return number('A boost converter must lift ' + Vb + ' V to ' + Vh + ' V. What duty cycle does it need, as a percentage?' + dpNote(1), (1 - Vb / Vh) * 100, { dp: 1, unit: '%', v: 'Dboost', g: { Vin: Vb, Vo: Vh } },
        ['Turn the rule round: D = 1 ' + MINUS + ' V_in ' + DIV + ' V_out.', 'Divide: ' + Vb + ' ' + DIV + ' ' + Vh + ' = ' + trim(Vb / Vh, 4) + '.', 'Take it from 1: D = 1 ' + MINUS + ' ' + trim(Vb / Vh, 4) + ' = ' + trim(1 - Vb / Vh, 4) + '.',
          'As a percentage: ' + trim(1 - Vb / Vh, 4) + ' ' + TIMES + ' 100 = ' + num((1 - Vb / Vh) * 100, 1) + '%.']);
    }
    var fk = R.pick([10, 20, 25, 40, 50, 100]), T = 1000 / fk;
    var tLine = 'Cover T in the triangle. 1 sits over f, so divide: T = 1 ' + DIV + ' ' + grouped(num(fk * 1000)) + ' = ' + num(T / 1e6) + ' s, which is ' + trim(T, 3) + ' ' + MU + 's.';
    if (R.bool()) {
      var Vo3; do { Vo3 = R.pick([3.3, 5, 9, 12, 15, 24]); } while (Vo3 >= Vin);
      var ton = Vo3 / Vin * T;
      return number('A buck converter switching at ' + fk + ' kHz turns ' + Vin + ' V into ' + num(Vo3) + ' V. For how many ' + MU + 's is its switch on in each cycle?' + dpNote(2), ton, { dp: 2, unit: MU + 's', v: 'ton', g: { Vin: Vin, Vo: Vo3, f: fk } },
        ['Cover D in the triangle. V_out sits over V_in, so divide: D = ' + num(Vo3) + ' ' + DIV + ' ' + Vin + ' = ' + trim(Vo3 / Vin, 4) + '.', 'Turn kHz into Hz. Going down a rung, multiply by 1000: ' + fk + ' ' + TIMES + ' 1000 = ' + grouped(num(fk * 1000)) + ' Hz.', tLine,
          'The switch is on for D of each period: t_on = ' + trim(Vo3 / Vin, 4) + ' ' + TIMES + ' ' + trim(T, 3) + ' = ' + num(ton, 2) + ' ' + MU + 's.']);
    }
    var tn, d3;
    do { tn = R.int(1, 19) * T / 20; d3 = tn / T; } while (d3 < 0.1 || d3 > 0.8);
    tn = round(tn, 3); d3 = tn / T;
    return number('A boost converter runs from ' + Vb + ' V, switching at ' + fk + ' kHz. Its switch is on for ' + num(tn) + ' ' + MU + 's in each cycle. Find its output voltage.' + dpNote(2), Vb / (1 - d3), { dp: 2, unit: 'V', v: 'boostT', g: { Vin: Vb, f: fk, ton: tn } },
      ['Turn kHz into Hz. Going down a rung, multiply by 1000: ' + fk + ' ' + TIMES + ' 1000 = ' + grouped(num(fk * 1000)) + ' Hz.', tLine, 'Use the rule D = t_on ' + DIV + ' T: D = ' + num(tn) + ' ' + DIV + ' ' + trim(T, 3) + ' = ' + trim(d3, 4) + '.',
        'Use the rule V_out = V_in ' + DIV + ' (1 ' + MINUS + ' D): ' + Vb + ' ' + DIV + ' (1 ' + MINUS + ' ' + trim(d3, 4) + ') = ' + Vb + ' ' + DIV + ' ' + trim(1 - d3, 4) + ' = ' + num(Vb / (1 - d3), 2) + ' V.']);
  });

  // Module 12: digital systems.
  var PLACES8 = [128, 64, 32, 16, 8, 4, 2, 1];
  // The place values that hold a 1 in v (w bits), biggest first.
  function onesOf(v, w) { var out = []; for (var b = w - 1; b >= 0; b--) if (v & (1 << b)) out.push(1 << b); return out; }
  function placeLine(w) { var p = []; for (var b = w - 1; b >= 0; b--) p.push(1 << b); return 'Write the place values over the bits, from the right: ' + p.join(', ') + '.'; }
  function addOnes(v, w) { var o = onesOf(v, w); return o.length ? (o.length > 1 ? 'Add the place values that hold a 1: ' + o.join(' + ') + ' = ' + v + '.' : 'Only the ' + o[0] + ' holds a 1, so the value is ' + v + '.') : 'No bit holds a 1, so the value is 0.'; }
  // Decimal to binary by taking away the place values that fit, biggest first.
  function toBinLines(v, w) {
    var p = []; for (var b = w - 1; b >= 0; b--) p.push(1 << b);
    var out = ['The place values are ' + p.join(', ') + '. Take away the biggest that fits, again and again.'], left = v;
    onesOf(v, w).forEach(function (p) { out.push(p + ' fits in ' + left + ', so write a 1 under ' + p + ': ' + left + ' ' + MINUS + ' ' + p + ' = ' + (left - p) + '.'); left -= p; });
    out.push('Write 0 under every other place value: ' + v + ' = ' + bits(v, w) + '.');
    return out;
  }
  var HEXD = '0123456789ABCDEF';
  function nibLine(n) { var o = onesOf(n, 4); return bits(n, 4) + ' = ' + (o.length > 1 ? o.join(' + ') + ' = ' + n : n) + (n >= 10 ? ', which is ' + HEXD[n] + '.' : '.'); }
  function hexDigit(d) { return d < 10 ? String(d) : HEXD[d] + ' (' + d + ')'; }
  skill('ee-dig', 'ee-binary', 'Binary, hex and BCD', { calc: false, hint: rule('Binary place values, from the right: 1, 2, 4, 8, 16, 32, 64, 128. Each hex digit stands for 4 bits: 0 to 9, then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. BCD writes each decimal digit as its own 4 bits.') }, function (L, R) {
    var v;
    if (L === 1) {
      v = R.int(5, 255);
      if (R.bool()) return number('What decimal number is the binary ' + bits(v, 8) + '?', v, { v: 'b2d', g: { v: v } }, [placeLine(8), addOnes(v, 8)]);
      return code('Write ' + v + ' in binary, as 8 bits.', v, 2, 8, toBinLines(v, 8), { v: 'd2b', g: { v: v } });
    }
    if (L === 2) {
      v = R.int(17, 255);
      var hi = v >> 4, lo = v & 15, w = R.pick(['h2d', 'd2h', 'b2h']);
      if (w === 'h2d') return number('What decimal number is the hex ' + hex(v) + '?', v, { v: 'h2d', g: { v: v } },
        ['The left digit counts sixteens and the right digit counts ones.', hex(v) + ': ' + hexDigit(hi) + ' sixteens and ' + hexDigit(lo) + ' ones.', 'Work it out: ' + hi + ' ' + TIMES + ' 16 + ' + lo + ' = ' + (hi * 16) + ' + ' + lo + ' = ' + v + '.']);
      if (w === 'd2h') return code('Write ' + v + ' in hex.', v, 16, 0, ['Divide by 16: ' + v + ' ' + DIV + ' 16 = ' + hi + ', remainder ' + lo + '.', 'The ' + hi + ' sixteens give the left digit, ' + HEXD[hi] + '. The remainder ' + lo + ' gives the right digit, ' + HEXD[lo] + '.', 'So ' + v + ' in hex is ' + hex(v) + '.'], { v: 'd2h', g: { v: v } });
      return code('Write the binary ' + bits(v, 8) + ' in hex.', v, 16, 0, ['Split it into groups of 4 bits from the right: ' + bits(hi, 4) + ' and ' + bits(lo, 4) + '.',
        'Left group: ' + nibLine(hi), 'Right group: ' + nibLine(lo), 'So the hex is ' + hex(v) + '.'], { v: 'b2h', g: { v: v } });
    }
    var w3 = R.pick(['d2bcd', 'bcd2d', 'h2d3']);
    if (w3 === 'h2d3') {
      v = R.int(256, 4095);
      var d2 = v >> 8, d1 = (v >> 4) & 15, d0 = v & 15;
      return number('What decimal number is the hex ' + hex(v) + '?', v, { v: 'h2d', g: { v: v } },
        ['The place values in hex, from the right, are 1, 16 and 16 ' + TIMES + ' 16 = 256.', hex(v) + ': ' + hexDigit(d2) + ' lots of 256, ' + hexDigit(d1) + ' sixteens and ' + hexDigit(d0) + ' ones.',
          'Work it out: ' + d2 + ' ' + TIMES + ' 256 + ' + d1 + ' ' + TIMES + ' 16 + ' + d0 + ' = ' + (d2 * 256) + ' + ' + (d1 * 16) + ' + ' + d0 + ' = ' + v + '.']);
    }
    v = R.int(10, 999);
    var digits = String(v).split('').map(Number), bcd = digits.reduce(function (a, d) { return a * 16 + d; }, 0), width = digits.length * 4;
    if (w3 === 'd2bcd') return code('Write ' + v + ' in BCD.', bcd, 2, width, ['BCD writes each decimal digit as its own 4 bits.'].concat(digits.map(function (d) { return d + ' = ' + bits(d, 4) + '.'; }), ['Put the groups side by side: ' + bits(bcd, width) + '.']), { v: 'd2bcd', g: { v: v } });
    return number('A digital meter\'s display is fed the BCD ' + bits(bcd, width) + '. What decimal number does it show?', v, { v: 'bcd2d', g: { bcd: bcd, w: width } },
      ['Split it into groups of 4 bits from the left: ' + digits.map(function (d) { return bits(d, 4); }).join(', ') + '.'].concat(digits.map(function (d) { return bits(d, 4) + ' = ' + d + '.'; }),
        ['Each group is one decimal digit, so read them in order: ' + v + '.']));
  });
  skill('ee-dig', 'ee-twos', 'Two\'s complement in 8 bits', { calc: false, keys: [MINUS], hint: rule('In 8 bits the left bit is worth ' + MINUS + '128 and the others are worth 64, 32, 16, 8, 4, 2, 1 as usual. To write ' + MINUS + 'n: write n in 8 bits, flip every bit, then add 1.') }, function (L, R) {
    function valueLines(p) {
      var neg = p & 128, rest = p & 127, o = onesOf(rest, 7), s = neg ? rest - 128 : rest;
      var lines = ['In 8 bits the left bit is worth ' + MINUS + '128. The others are worth 64, 32, 16, 8, 4, 2, 1.'];
      if (neg) lines.push('The left bit is 1, so start at ' + MINUS + '128.', o.length ? 'Add the place values of the other 1s: ' + o.join(' + ') + ' = ' + rest + '.' : 'No other bit holds a 1.', 'Put them together: ' + MINUS + '128 + ' + rest + ' = ' + num(s) + '.');
      else lines.push('The left bit is 0, so the number is positive.', o.length > 1 ? 'Add the place values that hold a 1: ' + o.join(' + ') + ' = ' + rest + '.' : 'Only the ' + o[0] + ' holds a 1, so the value is ' + rest + '.');
      return { s: s, lines: lines };
    }
    function negLines(n) {
      var p = (256 - n) & 255, flip = (~n) & 255;
      return ['Write ' + n + ' in 8 bits: ' + bits(n, 8) + '.', 'Flip every bit, 0 to 1 and 1 to 0: ' + bits(flip, 8) + '.', 'Add 1: ' + bits(flip, 8) + ' + 1 = ' + bits(p, 8) + '.'];
    }
    var p, n, o;
    if (L === 1) {
      p = R.bool() || R.bool() ? R.int(128, 255) : R.int(3, 127);
      o = valueLines(p);
      return number('What decimal number is the 8-bit two\'s complement pattern ' + bits(p, 8) + '?', o.s, { v: 'val', g: { p: p } }, o.lines);
    }
    if (L === 2) {
      n = R.int(1, 128); p = (256 - n) & 255;
      return code('Write ' + MINUS + n + ' as an 8-bit two\'s complement pattern.', p, 2, 8, negLines(n).concat(['Check: the left bit is worth ' + MINUS + '128, and ' + MINUS + '128 + ' + (p & 127) + ' = ' + MINUS + n + '.']), { v: 'neg', g: { n: n } });
    }
    var a = R.int(5, 100), b = R.int(5, 100), r = a - b, pa = a, pb = (256 - b) & 255, raw = pa + pb, pr = raw & 255;
    var addLines = ['Write ' + a + ' in 8 bits: ' + bits(a, 8) + '.'].concat(negLines(b).map(function (x, i) { return i === 0 ? 'Write ' + MINUS + b + ' by two\'s complement. First, ' + b + ' in 8 bits: ' + bits(b, 8) + '.' : x; }),
      ['Add the two patterns: ' + bits(pa, 8) + ' + ' + bits(pb, 8) + ' = ' + (raw > 255 ? '1 ' + bits(pr, 8) : bits(pr, 8)) + '.'],
      raw > 255 ? ['Drop the carry out of the left bit: ' + bits(pr, 8) + '.'] : ['There is no carry out to drop.']);
    if (R.bool()) return code('Work out ' + a + ' ' + MINUS + ' ' + b + ' the way a processor does: add ' + a + ' to ' + MINUS + b + ' in 8-bit two\'s complement. Give the 8-bit result.', pr, 2, 8,
      addLines.concat(['Check: ' + a + ' ' + MINUS + ' ' + b + ' = ' + num(r) + ', and ' + bits(pr, 8) + ' reads as ' + num(r) + '.']), { v: 'sub', g: { a: a, b: b } });
    return number('Add ' + bits(pa, 8) + ' and ' + bits(pb, 8) + ' in 8-bit two\'s complement, dropping any carry out. What decimal number is the result?', r, { v: 'sum', g: { a: pa, b: pb } },
      ['Add the two patterns: ' + bits(pa, 8) + ' + ' + bits(pb, 8) + ' = ' + (raw > 255 ? '1 ' + bits(pr, 8) : bits(pr, 8)) + '.'].concat(raw > 255 ? ['Drop the carry out of the left bit: ' + bits(pr, 8) + '.'] : [], valueLines(pr).lines));
  });
  // Binary addition, column by column from the right: the lines, the sum and the carry out.
  function addCols(a, b, w, cin) {
    var c = cin || 0, out = [], s = 0;
    if (cin) out.push('Start with the carry in of 1 in the right column.');
    for (var i = 0; i < w; i++) {
      var x = (a >> i) & 1, y = (b >> i) & 1, t = x + y + c, name = 'Column ' + (i + 1) + (i === 0 ? ', on the right' : '');
      out.push(name + ': ' + x + ' + ' + y + (c ? ' + 1 carried' : '') + ' = ' + t + (t >= 2 ? ', so write ' + (t & 1) + ' and carry 1.' : ', so write ' + t + '.'));
      s |= (t & 1) << i; c = t >> 1;
    }
    return { s: s, c: c, lines: out };
  }
  skill('ee-dig', 'ee-adder', 'Binary addition and the carry out', { calc: false, hint: rule('Add column by column from the right: 0 + 0 = 0; 1 + 0 = 1; 1 + 1 = 2, so write 0 and carry 1; 1 + 1 + 1 = 3, so write 1 and carry 1. A carry out of the left column is the carry out.') }, function (L, R) {
    var a, b, o;
    if (L === 1) {
      do { a = R.int(1, 14); b = R.int(1, 14); } while (a + b > 15);
      o = addCols(a, b, 4);
      return code('Add the 4-bit numbers ' + bits(a, 4) + ' and ' + bits(b, 4) + '. Give the 4-bit sum.', o.s, 2, 4, o.lines.concat(['So the sum is ' + bits(o.s, 4) + '.', 'Check in decimal: ' + a + ' + ' + b + ' = ' + (a + b) + '.']), { v: 'sum4', g: { a: a, b: b } });
    }
    if (L === 2) {
      a = R.int(20, 250); b = R.int(20, 250); o = addCols(a, b, 8);
      if (R.bool()) return code('Add ' + bits(a, 8) + ' and ' + bits(b, 8) + '. Give the 8-bit sum, leaving out any carry out of the left column.', o.s, 2, 8,
        o.lines.concat(['So the 8-bit sum is ' + bits(o.s, 8) + (o.c ? ', with a carry out of 1.' : '.')]), { v: 'sum8', g: { a: a, b: b } });
      return number('Add ' + bits(a, 8) + ' and ' + bits(b, 8) + ' in an 8-bit adder. What is the carry out of the left column, 0 or 1?', o.c, { v: 'cout8', g: { a: a, b: b } },
        o.lines.concat(['The carry out of column 8 is ' + o.c + '.', 'Check in decimal: ' + a + ' + ' + b + ' = ' + (a + b) + (a + b > 255 ? ', more than 255, so it needs the carry.' : ', which fits in 8 bits, 255 at most.')]));
    }
    a = R.int(1, 15); b = R.int(1, 15); o = addCols(a, b, 4, 1);
    var said = 'A 4-bit adder, four full adders in a chain, adds ' + bits(a, 4) + ' and ' + bits(b, 4) + ' with a carry in of 1.', w = R.pick(['s', 'c', 'd']);
    if (w === 's') return code(said + ' Give its 4-bit sum.', o.s, 2, 4, o.lines.concat(['So the 4-bit sum is ' + bits(o.s, 4) + (o.c ? ', with a carry out of 1.' : '.')]), { v: 'sum3', g: { a: a, b: b } });
    if (w === 'c') return number(said + ' What is its carry out, 0 or 1?', o.c, { v: 'cout3', g: { a: a, b: b } }, o.lines.concat(['The carry out of column 4 is ' + o.c + '.']));
    return number(said + ' The carry out and the 4 sum bits together make a 5-bit number. What is it in decimal?', a + b + 1, { v: 'dec3', g: { a: a, b: b } },
      o.lines.concat(['Put the carry out in front of the sum: ' + o.c + ' ' + bits(o.s, 4) + '.', 'Its place values from the right are 1, 2, 4, 8 and 16: ' + (onesOf(o.c * 16 + o.s, 5).join(' + ') || '0') + ' = ' + (a + b + 1) + '.']));
  });
  skill('ee-dig', 'ee-counter', 'Counters and flip-flops', { calc: true, hint: rule('A mod-N counter counts 0 to N ' + MINUS + ' 1, then starts again at 0: after k pulses it shows the remainder of k ' + DIV + ' N. One flip-flop holds 2 states, so n flip-flops hold 2^{n}: N states need the smallest n with 2^{n} at least N. Each flip-flop in a ripple counter halves the frequency: f_out = f_in ' + DIV + ' 2^{n}.') }, function (L, R) {
    var MODS = [3, 5, 6, 8, 10, 12, 16, 24, 60], N = R.pick(MODS), k, s;
    function modLines(start, k, N) {
      var t = start + k, q = Math.floor(t / N), r = t % N, lines = ['A mod-' + N + ' counter counts 0 to ' + (N - 1) + ', then starts again at 0.'];
      if (start) lines.push('Add the pulses to where it started: ' + start + ' + ' + k + ' = ' + t + '.');
      lines.push(q ? 'Take out the whole cycles of ' + N + ': ' + t + ' = ' + q + ' ' + TIMES + ' ' + N + ' + ' + r + '.' : t + ' is less than ' + N + ', so there is no whole cycle to take out.');
      lines.push('So it shows ' + r + '.');
      return { r: r, lines: lines };
    }
    if (L === 1) {
      k = R.int(N + 1, 99);
      var o1 = modLines(0, k, N);
      return number('A mod-' + N + ' counter starts at 0. What does it show after ' + k + ' clock pulses?', o1.r, { v: 'mod', g: { N: N, k: k, s: 0 } }, o1.lines);
    }
    function pow2(n) { return Math.pow(2, n); }
    if (L === 2) {
      if (R.bool()) {
        var M = R.int(3, 1000), n = Math.ceil(Math.log2(M) - 1e-12), list = [];
        for (var j = 1; j <= n; j++) list.push(pow2(j));
        return number('A counter must have ' + M + ' different states. How many flip-flops does it need, at least?', n, { v: 'ff', g: { M: M } },
          ['Each flip-flop doubles the states: ' + list.join(', ') + '.', 'The first power of 2 that reaches ' + M + ' is 2^{' + n + '} = ' + pow2(n) + '.', 'So it needs ' + n + ' flip-flops.']);
      }
      var fin = R.pick([1000, 2000, 4800, 5000, 8000, 10000, 12000, 16000, 50000, 100000]), nf = R.int(2, 8), fo = fin / pow2(nf);
      return number('A ripple counter of ' + nf + ' flip-flops is clocked at ' + num(fin) + ' Hz. Find the frequency at its last output.' + dpNote(3), fo, { dp: 3, unit: 'Hz', v: 'div', g: { f: fin, n: nf } },
        ['Each flip-flop halves the frequency, so ' + nf + ' of them divide by 2^{' + nf + '} = ' + pow2(nf) + '.', 'Divide: ' + num(fin) + ' ' + DIV + ' ' + pow2(nf) + ' = ' + num(fo, 3) + ' Hz.']);
    }
    var w = R.pick(['need', 'start', 'bcd']);
    if (w === 'need') {
      var target = R.pick([1, 2, 4, 8, 16, 50, 60, 100, 128]), nn = R.int(4, 15), f0 = target * pow2(nn);
      while (f0 >= 1e7) { nn--; f0 = target * pow2(nn); }
      return number('A ripple counter divides ' + an(num(f0) + ' Hz', true) + ' clock down to ' + target + ' Hz. How many flip-flops does it have?', nn, { v: 'need', g: { f: f0, target: target } },
        ['Find how many times it divides: ' + num(f0) + ' ' + DIV + ' ' + target + ' = ' + num(pow2(nn)) + '.', 'Each flip-flop halves the frequency, so find the power of 2 that makes ' + num(pow2(nn)) + ': 2^{' + nn + '} = ' + num(pow2(nn)) + '.', 'So it has ' + nn + ' flip-flops.']);
    }
    if (w === 'start') {
      s = R.int(1, N - 1); k = R.int(N, 120);
      var o3 = modLines(s, k, N);
      return number('A mod-' + N + ' counter shows ' + s + '. What does it show after ' + k + ' more clock pulses?', o3.r, { v: 'mod', g: { N: N, k: k, s: s } }, o3.lines);
    }
    k = R.int(11, 150);
    var o4 = modLines(0, k, 10);
    return code('A mod-10 counter starts at 0 and drives a display in BCD. After ' + k + ' clock pulses, what are its 4 outputs?', o4.r, 2, 4, o4.lines.concat(['In 4 bits: ' + o4.r + ' = ' + bits(o4.r, 4) + '.']), { v: 'bcd', g: { k: k } });
  });

  // ---------- the electrical curriculum, Stage 4: Modules 13 to 16 (docs/courses/electrical/CURRICULUM.md) ----------
  // Worked as Stage 3 is: one action a line, the numbers written in again. A triangle only on three
  // single values (V = IZ in polar, I = U0 ÷ Zs, P = VI at unity power factor, V = IR across a 250 Ω
  // resistor, per unit = actual ÷ base with actual on top); a rule in one line where a corner would hold
  // a product, a power, a root or a constant (i = C × dv/dt, v = V × (1 − e^{−t/τ}), ζ = (R ÷ 2) × √(C ÷ L),
  // G ÷ (1 + GH), Z_base = kV² ÷ MVA, I = S ÷ (√3 × V_L), t = TMS × 0.14 ÷ (M^{0.02} − 1), S = √(I² × t) ÷ k).
  // Constants and table values come in the question as "say" values (k, efficiencies, shares, MTBFs):
  // BS 7671's tables are never reproduced. Supplies: 50 or 60 Hz; 230 V or 110 V single-phase; 400 V or
  // 440 V three-phase with √3, never P = VI on a three-phase supply.
  var ANG = '∠', OMEGA = 'ω', ZETA = 'ζ', TAU_ = 'τ';
  // a + jb as it is written: 6 + j8, 6 − j8, and −j16 for a reactance on its own.
  function rect(a, b) { return (a ? trim(a, 3) + (b < 0 ? ' ' + MINUS + ' j' : ' + j') : (b < 0 ? MINUS + 'j' : 'j')) + trim(Math.abs(b), 3); }
  function pol(r, th) { return trim(r, 3) + ANG + trim(th, 2) + DEG; }
  // A number or an angle in brackets when it is negative, inside a sum: (−4), (−36.87°).
  function bk(x, dp) { return x < 0 ? '(' + trim(x, dp == null ? 4 : dp) + ')' : trim(x, dp == null ? 4 : dp); }
  function ba(x) { return x < 0 ? '(' + trim(x, 2) + DEG + ')' : trim(x, 2) + DEG; }
  function uF2F(uF) { return 'Put C in farads: ' + num(uF) + ' ' + MU + 'F = ' + sig(uF * 1e-6, 6) + ' F.'; }
  // e^{−x}, worked as the calculator's eˣ key gives it.
  function eLine(x) { return 'Work out e^{' + MINUS + trim(x, 4) + '} = ' + sig(Math.exp(-x), 4) + '.'; }
  function fromOne(x) { return 'Take it from 1: 1 ' + MINUS + ' ' + sig(Math.exp(-x), 4) + ' = ' + sig(1 - Math.exp(-x), 4) + '.'; }

  // Module 13: engineering maths.
  skill('ee-maths', 'ee-polar', 'Complex numbers: polar form and parallel impedances', { calc: true, keys: [MINUS], hint: rule('To polar: r = ' + ROOT + '(a² + b²) by Pythagoras, and ' + THETA + ' = tan^{' + MINUS + '1}(b ' + DIV + ' a) by TOA. Back to rectangular: a = r cos ' + THETA + ' and b = r sin ' + THETA + '. Multiply: multiply the lengths, add the angles. Divide: divide the lengths, take away the angles. Two in parallel: product over sum, with the bottom added in rectangular.') }, function (L, R) {
    function toPol(a, b, who, dpR, dpT) {
      var r = Math.hypot(a, b), th = dg(Math.atan2(b, a));
      return { r: r, th: th, lines: ['Find ' + who + ' length by Pythagoras: r = ' + ROOT + '(' + trim(a, 3) + '² + ' + bk(b, 3) + '²) = ' + (dpR == null ? trim(r, 3) : num(r, dpR)) + '.',
        'Find ' + who + ' angle by TOA: ' + THETA + ' = tan^{' + MINUS + '1}(' + trim(b, 3) + ' ' + DIV + ' ' + trim(a, 3) + ') = ' + (dpT == null ? trim(th, 2) : num(th, dpT)) + DEG + '.'] };
    }
    var a, b, r, th, o, said, V;
    if (L === 1) {
      var w = R.pick(['r', 'th', 're', 'im']);
      if (w === 'r' || w === 'th') {
        a = R.int(1, 30); b = R.nz(-30, 30);
        said = (b < 0 ? 'A resistor and a capacitor in series have an impedance of ' : 'A coil with some resistance has an impedance of ') + rect(a, b) + ' ' + OHM + '.';
        o = toPol(a, b, 'its', 2, 2);
        if (w === 'r') return number(said + ' Find its length r in polar form.' + dpNote(2), o.r, { dp: 2, unit: OHM, v: 'r', g: { a: a, b: b } }, [o.lines[0]]);
        return number(said + ' Find its angle ' + THETA + ' in polar form, in degrees, negative below the line.' + dpNote(2), o.th, { dp: 2, unit: DEG, v: 'th', g: { a: a, b: b } },
          [o.lines[1], b < 0 ? 'A capacitor\'s j part points down, so the angle is negative.' : 'A coil\'s j part points up, so the angle is positive.']);
      }
      r = R.int(2, 60); th = R.sign() * R.int(50, 850) / 10;
      said = 'An impedance is ' + pol(r, th) + ' ' + OHM + '.';
      if (w === 're') {
        var re = r * Math.cos(rad(th));
        return number(said + ' Find its resistance, the plain part a in rectangular form.' + dpNote(2), re, { dp: 2, unit: OHM, v: 're', g: { r: r, th: th } },
          ['Use a = r cos ' + THETA + ': a = ' + r + ' ' + TIMES + ' cos(' + trim(th, 2) + DEG + ') = ' + num(re, 2) + ' ' + OHM + '.']);
      }
      var im = r * Math.sin(rad(th));
      return number(said + ' Find its reactance, the j part b in rectangular form, negative if it points down.' + dpNote(2), im, { dp: 2, unit: OHM, v: 'im', g: { r: r, th: th } },
        ['Use b = r sin ' + THETA + ': b = ' + r + ' ' + TIMES + ' sin(' + trim(th, 2) + DEG + ') = ' + num(im, 2) + ' ' + OHM + '.', im < 0 ? 'Negative, so it points down: it acts like a capacitor.' : 'Positive, so it points up: it acts like a coil.']);
    }
    if (L === 2) {
      var w2 = R.pick(['div', 'mul', 'rect']), ask = R.pick(['abs', 'ang']), lines, len, ang, unit, who;
      if (w2 === 'mul') {
        var I = R.int(4, 80) / 2, Ia = R.pick([0, -10, -20, -30, -45, 15, 30]);
        r = R.int(2, 60); th = R.sign() * R.int(50, 800) / 10; len = I * r; ang = Ia + th; unit = 'V'; who = 'V';
        said = 'A current of ' + pol(I, Ia) + ' A flows through an impedance of ' + pol(r, th) + ' ' + OHM + '.';
        lines = ['Cover V in the triangle, with Z in R\'s place. I and Z sit side by side, so multiply: V = ' + pol(I, Ia) + ' ' + TIMES + ' ' + pol(r, th) + '.',
          'Multiply the lengths: ' + trim(I, 3) + ' ' + TIMES + ' ' + r + ' = ' + (ask === 'abs' ? num(len, 2) : trim(len, 3)) + ' V.',
          'Add the angles: ' + trim(Ia, 2) + DEG + ' + ' + ba(th) + ' = ' + (ask === 'ang' ? num(ang, 2) : trim(ang, 2)) + DEG + '.', 'So V = ' + pol(len, ang) + ' V.'];
        return number(said + (ask === 'abs' ? ' Find the size of the voltage across it.' : ' Find the angle of the voltage across it, in degrees.') + dpNote(2), ask === 'abs' ? len : ang,
          { dp: 2, unit: ask === 'abs' ? 'V' : DEG, v: 'mul', g: { I: I, Ia: Ia, r: r, th: th, ask: ask } }, lines);
      }
      V = R.pick([230, 110]);
      var pv = w2 === 'div' ? R.pick([0, 0, -30, 30, -120, 120]) : 0;
      lines = [];
      if (w2 === 'rect') {
        a = R.int(2, 40); b = R.nz(-40, 40);
        o = toPol(a, b, 'Z\'s'); r = o.r; th = o.th; lines = o.lines;
        said = 'A ' + V + ' V supply feeds a load of ' + rect(a, b) + ' ' + OHM + '. Take the supply voltage as the reference, at 0' + DEG + '.';
      } else {
        r = R.int(5, 80); th = R.int(50, 800) / 10;
        if (Math.abs(pv) === 120 ? pv < 0 : R.bool()) th = -th;
        said = 'A supply of ' + pol(V, pv) + ' V feeds a load of ' + pol(r, th) + ' ' + OHM + '.';
      }
      len = V / r; ang = pv - th;
      lines = lines.concat(['Cover I in the triangle, with Z in R\'s place. V sits over Z, so divide: I = ' + pol(V, pv) + ' ' + DIV + ' ' + pol(r, th) + '.',
        'Divide the lengths: ' + V + ' ' + DIV + ' ' + trim(r, 3) + ' = ' + (ask === 'abs' ? num(len, 2) : trim(len, 3)) + ' A.',
        'Take away the angles: ' + trim(pv, 2) + DEG + ' ' + MINUS + ' ' + ba(th) + ' = ' + (ask === 'ang' ? num(ang, 2) : trim(ang, 2)) + DEG + '.', 'So I = ' + pol(len, ang) + ' A.']);
      return number(said + (ask === 'abs' ? ' Find the size of the current.' : ' Find the angle of the current, in degrees, negative if it lags.') + dpNote(2), ask === 'abs' ? len : ang,
        { dp: 2, unit: ask === 'abs' ? 'A' : DEG, v: 'div', g: { V: V, pv: pv, r: r, th: th, ask: ask } }, lines);
    }
    // A motor and its correction capacitor in parallel, by complex product over sum.
    var Rm = R.int(2, 20), XL = R.int(2, 25), XC = R.nz(4, 40, [XL]), d = XL - XC;
    V = R.pick([230, 110]);
    var m = toPol(Rm, XL, 'the motor\'s'), bot = toPol(Rm, d, 'the bottom\'s'), top = m.r * XC, tang = m.th - 90, Z = top / bot.r, Zang = tang - bot.th, ask3 = R.pick(['len', 'ang', 'I']);
    var steps = ['Use product over sum: Z = (Z_1 ' + TIMES + ' Z_2) ' + DIV + ' (Z_1 + Z_2).'].concat(m.lines, ['The capacitor is ' + pol(XC, -90) + ' ' + OHM + '.',
      'Add the bottom in rectangular: ' + rect(Rm, XL) + ' ' + MINUS + ' j' + XC + ' = ' + rect(Rm, d) + ' ' + OHM + '.'], bot.lines,
      ['Multiply the top: ' + trim(m.r, 3) + ' ' + TIMES + ' ' + XC + ' = ' + trim(top, 3) + ', and ' + trim(m.th, 2) + DEG + ' + (' + MINUS + '90' + DEG + ') = ' + trim(tang, 2) + DEG + '.',
        'Divide the lengths: ' + trim(top, 3) + ' ' + DIV + ' ' + trim(bot.r, 3) + ' = ' + (ask3 === 'len' ? num(Z, 2) : trim(Z, 3)) + ' ' + OHM + '.',
        'Take away the angles: ' + trim(tang, 2) + DEG + ' ' + MINUS + ' ' + ba(bot.th) + ' = ' + (ask3 === 'ang' ? num(Zang, 2) : trim(Zang, 2)) + DEG + '.']);
    said = 'A motor of ' + rect(Rm, XL) + ' ' + OHM + ' has a correction capacitor of ' + rect(0, -XC) + ' ' + OHM + ' across it, on a ' + V + ' V supply.';
    var g3 = { R: Rm, XL: XL, XC: XC, V: V, ask: ask3 };
    if (ask3 === 'len') return number(said + ' Find the length of the impedance the supply sees.' + dpNote(2), Z, { dp: 2, unit: OHM, v: 'par', g: g3 }, steps);
    if (ask3 === 'ang') return number(said + ' Find the angle of the impedance the supply sees, in degrees, negative below the line.' + dpNote(2), Zang, { dp: 2, unit: DEG, v: 'par', g: g3 }, steps);
    return number(said + ' Find the size of the supply current.' + dpNote(2), V / Z, { dp: 2, unit: 'A', v: 'par', g: g3 },
      steps.concat(['Cover I in the triangle, with Z in R\'s place. V sits over Z, so divide: I = ' + V + ' ' + DIV + ' ' + trim(Z, 3) + ' = ' + num(V / Z, 2) + ' A.']));
  });
  // Rows of a grid as the lesson writes them: 6, −4 over −4, 8, or 6, −3, −2 / −3, 6, −1 / ….
  function rowsOf(M, sep) { return M.map(function (row) { return row.map(function (x) { return num(x); }).join(', '); }).join(sep); }
  function det2Line(lead, M) {
    var a = M[0][0], b = M[0][1], c = M[1][0], d = M[1][1];
    return lead + bk(a) + ' ' + TIMES + ' ' + bk(d) + ' ' + MINUS + ' ' + bk(b) + ' ' + TIMES + ' ' + bk(c) + ' = ' + num(a * d) + ' ' + MINUS + ' ' + bk(b * c) + ' = ' + num(a * d - b * c) + '.';
  }
  function det3(M) {
    var names = ['Top-left', 'Top-middle', 'Top-right'], mins = [], lines = [];
    for (var j = 0; j < 3; j++) {
      var sub = [1, 2].map(function (i) { return [0, 1, 2].filter(function (k) { return k !== j; }).map(function (k) { return M[i][k]; }); });
      var mn = sub[0][0] * sub[1][1] - sub[0][1] * sub[1][0];
      mins.push(mn);
      lines.push(names[j] + ' ' + num(M[0][j]) + ' leaves ' + rowsOf(sub, ' over ') + ': ' + bk(sub[0][0]) + ' ' + TIMES + ' ' + bk(sub[1][1]) + ' ' + MINUS + ' ' + bk(sub[0][1]) + ' ' + TIMES + ' ' + bk(sub[1][0]) + ' = ' + num(mn) + '.');
    }
    var D = M[0][0] * mins[0] - M[0][1] * mins[1] + M[0][2] * mins[2];
    lines.push('Add with the signs plus, minus, plus: det = ' + bk(M[0][0]) + ' ' + TIMES + ' ' + bk(mins[0]) + ' ' + MINUS + ' ' + bk(M[0][1]) + ' ' + TIMES + ' ' + bk(mins[1]) + ' + ' + bk(M[0][2]) + ' ' + TIMES + ' ' + bk(mins[2]) + ' = ' + num(D) + '.');
    return { D: D, lines: lines };
  }
  skill('ee-maths', 'ee-cramer', 'Determinants and Cramer\'s rule', { calc: true, keys: [MINUS], hint: rule('A 2 ' + TIMES + ' 2 determinant: top-left ' + TIMES + ' bottom-right, minus top-right ' + TIMES + ' bottom-left. A 3 ' + TIMES + ' 3: take each number on the top row times the 2 ' + TIMES + ' 2 left when you cross out its row and column, then add them with the signs plus, minus, plus. Cramer\'s rule: a current = the determinant with its column swapped for the EMFs ' + DIV + ' the grid\'s own determinant.') }, function (L, R) {
    function grid3() {
      var r12 = R.int(1, 4), r23 = R.int(1, 4), r13 = R.int(0, 3), n13 = r13 ? -r13 : 0;
      return [[R.int(r12 + r13 + 1, r12 + r13 + 10), -r12, n13], [-r12, R.int(r12 + r23 + 1, r12 + r23 + 10), -r23], [n13, -r23, R.int(r13 + r23 + 1, r13 + r23 + 10)]];
    }
    function swap(M, k, E) { return M.map(function (row, i) { return row.map(function (x, j) { return j === k ? E[i] : x; }); }); }
    var M, D, a, b, c, E, k, Ms, N, I;
    var rule2 = 'top-left ' + TIMES + ' bottom-right, minus top-right ' + TIMES + ' bottom-left: det = ';
    if (L === 1) {
      if (R.bool()) {
        a = R.int(4, 20); b = R.int(4, 20); c = R.int(1, Math.min(a, b) - 1); M = [[a, -c], [-c, b]];
        return number('Two mesh equations give the grid ' + rowsOf(M, ' over ') + '. Find its determinant.', a * b - c * c, { v: 'det2', g: { M: M } }, [det2Line('Use ' + rule2, M)]);
      }
      M = [[R.nz(-9, 9), R.nz(-9, 9)], [R.nz(-9, 9), R.nz(-9, 9)]];
      return number('Find the determinant of the grid ' + rowsOf(M, ' over ') + '.', M[0][0] * M[1][1] - M[0][1] * M[1][0], { v: 'det2', g: { M: M } }, [det2Line('Use ' + rule2, M)]);
    }
    if (L === 2) {
      if (R.bool()) {
        M = grid3();
        var o2 = det3(M);
        return number('Three mesh equations give the grid with rows ' + rowsOf(M, ' / ') + '. Find its determinant.', o2.D, { v: 'det3', g: { M: M } }, o2.lines);
      }
      a = R.int(4, 20); b = R.int(4, 20); c = R.int(1, Math.min(a, b) - 1); M = [[a, -c], [-c, b]];
      E = [R.pick([6, 12, 24, 28, 36, 48]), R.sign() * R.pick([6, 9, 12, 24])]; k = R.int(0, 1);
      D = a * b - c * c; Ms = swap(M, k, E); N = Ms[0][0] * Ms[1][1] - Ms[0][1] * Ms[1][0]; I = N / D;
      return number('Two mesh equations give the grid ' + rowsOf(M, ' over ') + ' and the EMF column ' + E.map(function (x) { return num(x); }).join(', ') + '. Find the mesh current I_' + (k + 1) + ' by Cramer\'s rule. A negative answer means it flows the other way.' + dpNote(2), I,
        { dp: 2, unit: 'A', v: 'cr2', g: { M: M, E: E, k: k } },
        [det2Line('Find the grid\'s determinant, ' + rule2, M), 'Swap column ' + (k + 1) + ' for the EMFs. The rows become ' + rowsOf(Ms, ' over ') + '.', det2Line('Find its determinant: det = ', Ms),
          'Divide by the grid\'s determinant: I_' + (k + 1) + ' = ' + num(N) + ' ' + DIV + ' ' + num(D) + ' = ' + num(I, 2) + ' A.']);
    }
    var o3;
    for (var t = 0; t < 30; t++) {
      M = grid3(); D = det3(M).D; k = R.int(0, 2);
      var e1 = R.pick([12, 24, 36, 48]), e2 = R.pick([6, 12, 24]);
      E = R.pick([[e1, 0, 0], [e1, 0, e2], [0, e1, 0], [e1, e2, 0], [0, 0, e1]]);
      Ms = swap(M, k, E); o3 = det3(Ms); I = o3.D / D;
      if (I >= 0.05) break;
    }
    return number('Three mesh equations give the grid with rows ' + rowsOf(M, ' / ') + ' and the EMF column ' + E.join(', ') + '. The grid\'s determinant is ' + D + '. Find the mesh current I_' + (k + 1) + ' by Cramer\'s rule.' + dpNote(2), I,
      { dp: 2, unit: 'A', v: 'cr3', g: { M: M, E: E, k: k } },
      ['Swap column ' + (k + 1) + ' for the EMF column. The rows become ' + rowsOf(Ms, ' / ') + '.'].concat(o3.lines, ['Divide by the grid\'s determinant: I_' + (k + 1) + ' = ' + num(o3.D) + ' ' + DIV + ' ' + D + ' = ' + num(I, 2) + ' A.']));
  });
  skill('ee-maths', 'ee-dvdt', 'Rates of change: i = C × dv/dt and v = L × di/dt', { calc: true, hint: formula('i = C ' + TIMES + ' dv/dt: the current is the capacitance times how fast the voltage changes.  v = L ' + TIMES + ' di/dt.  On a sine the steepest slope is ' + OMEGA + ' ' + TIMES + ' the peak, with ' + OMEGA + ' = 2' + PI + 'f and the peak = ' + ROOT + '2 ' + TIMES + ' the RMS') }, function (L, R) {
    var uF, Cf, rate, i, H, v;
    var iRule = 'Use the rule i = C ' + TIMES + ' dv/dt';
    if (L === 1) {
      if (R.bool()) {
        uF = R.pick([10, 22, 47, 100, 220, 470, 1000]); rate = R.pick([5, 10, 20, 50, 100, 120, 200, 500]); Cf = uF * 1e-6; i = Cf * rate;
        return number('The voltage on a ' + uF + ' ' + MU + 'F capacitor is rising steadily at ' + rate + ' V every second. Find the current flowing into it, in mA.' + dpNote(1), i * 1000, { dp: 1, unit: 'mA', v: 'iC', g: { C: uF, rate: rate } },
          [uF2F(uF), iRule + ': i = ' + sig(Cf, 6) + ' ' + TIMES + ' ' + rate + ' = ' + sig(i, 6) + ' A.', down(i, 'A', 'mA', 1)]);
      }
      H = R.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 5]); rate = R.pick([2, 3, 4, 5, 8, 10, 20, 50, 100]); v = H * rate;
      return number('The current in ' + an(num(H) + ' H', true) + ' contactor coil is rising at ' + rate + ' A every second. Taking the coil as ideal, find the voltage across it.', v, { unit: 'V', v: 'vL', g: { L: H, rate: rate } },
        ['Use the rule v = L ' + TIMES + ' di/dt: v = ' + num(H) + ' ' + TIMES + ' ' + rate + ' = ' + num(v) + ' V.']);
    }
    if (L === 2) {
      var w = R.pick(['ramp', 'kick', 'time']), ms, s;
      if (w === 'ramp') {
        uF = R.pick([10, 22, 47, 100, 220, 470]); var v1 = R.pick([0, 0, 2, 5]), v2 = v1 + R.pick([3, 5, 6, 10, 12, 20, 24]); ms = R.pick([2, 5, 10, 20, 25, 40, 50, 100, 200]);
        s = ms / 1000; rate = (v2 - v1) / s; Cf = uF * 1e-6; i = Cf * rate;
        return number('The voltage on a ' + uF + ' ' + MU + 'F capacitor climbs steadily from ' + v1 + ' V to ' + v2 + ' V in ' + ms + ' ms. Find the current flowing into it, in mA.' + dpNote(1), i * 1000, { dp: 1, unit: 'mA', v: 'ramp', g: { C: uF, v1: v1, v2: v2, ms: ms } },
          [up(ms, 'ms', 's'), 'Find the slope, rise over run: dv/dt = (' + v2 + ' ' + MINUS + ' ' + v1 + ') ' + DIV + ' ' + num(s) + ' = ' + trim(rate, 3) + ' V/s.', uF2F(uF),
            iRule + ': i = ' + sig(Cf, 6) + ' ' + TIMES + ' ' + trim(rate, 3) + ' = ' + sig(i, 6) + ' A.', down(i, 'A', 'mA', 1)]);
      }
      if (w === 'kick') {
        var mH = R.pick([10, 20, 50, 100, 200, 500]), I0 = R.pick([0.1, 0.2, 0.5, 1, 1.5, 2, 3]); ms = R.pick([0.1, 0.2, 0.5, 1, 2, 5]);
        H = mH / 1000; s = ms / 1000; rate = I0 / s; v = H * rate;
        return number('A switch breaks the ' + num(I0) + ' A in a ' + mH + ' mH relay coil, and the current falls to zero in ' + num(ms) + ' ms. Find the size of the voltage across the coil while it falls.' + dpNote(1), v,
          { dp: 1, unit: 'V', v: 'kick', g: { L: mH, I: I0, ms: ms } },
          [mhLine(mH), up(ms, 'ms', 's'), 'Find the slope: di/dt = ' + num(I0) + ' ' + DIV + ' ' + num(s) + ' = ' + trim(rate, 3) + ' A/s.', 'Use the rule v = L ' + TIMES + ' di/dt: v = ' + num(H) + ' ' + TIMES + ' ' + trim(rate, 3) + ' = ' + num(v, 1) + ' V.',
            'A voltage like that can spark across the contacts, which is why a switched coil gets a diode.']);
      }
      var mA = R.pick([1, 2, 5, 10, 20, 50]), dV = R.pick([1, 2, 5, 10, 12]);
      uF = R.pick([10, 22, 47, 100, 220, 470, 1000]); Cf = uF * 1e-6; rate = mA / 1000 / Cf; s = dV / rate;
      return number('A steady ' + mA + ' mA charges a ' + uF + ' ' + MU + 'F capacitor. How long does its voltage take to rise by ' + dV + ' V, in ms?' + dpNote(1), s * 1000, { dp: 1, unit: 'ms', v: 'time', g: { mA: mA, C: uF, dV: dV } },
        [up(mA, 'mA', 'A'), uF2F(uF), 'Turn the rule round: dv/dt = i ' + DIV + ' C = ' + num(mA / 1000) + ' ' + DIV + ' ' + sig(Cf, 6) + ' = ' + trim(rate, 4) + ' V/s.',
          'Divide the rise by the slope: t = ' + dV + ' ' + DIV + ' ' + trim(rate, 4) + ' = ' + sig(s, 6) + ' s.', down(s, 's', 'ms', 1)]);
    }
    var Vr = R.pick([230, 110]), f = R.pick([50, 60]), w3 = R.pick(['cap', 'coil']), om = 2 * Math.PI * f;
    var omLine = 'Find ' + OMEGA + ': ' + OMEGA + ' = 2' + PI + 'f = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' = ' + trim(om, 2) + ' rad/s.';
    if (w3 === 'cap') {
      uF = R.pick([1, 2.2, 4.7, 10, 15, 22, 33, 47]); Cf = uF * 1e-6;
      var pk = Vr * Math.SQRT2, slope = om * pk; i = Cf * slope;
      return number(an(num(uF) + ' ' + MU + 'F', false) + ' capacitor sits across a ' + Vr + ' V, ' + f + ' Hz supply. Find the current flowing into it at the instant the voltage crosses zero, its peak, in mA.' + dpNote(1), i * 1000,
        { dp: 1, unit: 'mA', v: 'cap', g: { V: Vr, f: f, C: uF } },
        ['Find the peak voltage. The peak is ' + ROOT + '2 ' + TIMES + ' the RMS: ' + ROOT + '2 ' + TIMES + ' ' + Vr + ' = ' + trim(pk, 2) + ' V.', omLine,
          'Find the steepest slope, as it crosses zero: dv/dt = ' + OMEGA + ' ' + TIMES + ' peak = ' + trim(om, 2) + ' ' + TIMES + ' ' + trim(pk, 2) + ' = ' + trim(slope, 0) + ' V/s.', uF2F(uF),
          iRule + ': i = ' + sig(Cf, 6) + ' ' + TIMES + ' ' + trim(slope, 0) + ' = ' + sig(i, 6) + ' A.', down(i, 'A', 'mA', 1)]);
    }
    H = R.pick([0.05, 0.1, 0.2, 0.25, 0.5, 1]); var Ipk = R.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), sl = om * Ipk; v = H * sl;
    return number(an(num(H) + ' H', false) + ' coil on a ' + f + ' Hz supply carries a sine current that peaks at ' + num(Ipk) + ' A. Find the voltage across it at the instant its current crosses zero, taking the coil as ideal.' + dpNote(1), v,
      { dp: 1, unit: 'V', v: 'coil', g: { f: f, L: H, I: Ipk } },
      [omLine, 'Find the steepest slope, as the current crosses zero: di/dt = ' + OMEGA + ' ' + TIMES + ' peak = ' + trim(om, 2) + ' ' + TIMES + ' ' + num(Ipk) + ' = ' + trim(sl, 2) + ' A/s.',
        'Use the rule v = L ' + TIMES + ' di/dt: v = ' + num(H) + ' ' + TIMES + ' ' + trim(sl, 2) + ' = ' + num(v, 1) + ' V.', 'That is the peak of the voltage: a coil\'s voltage leads its current by a quarter cycle.']);
  });
  skill('ee-maths', 'ee-area', 'Areas: average, RMS and energy', { calc: true, hint: formula('Half a sine: average = 0.637 ' + TIMES + ' peak.  RMS = 0.707 ' + TIMES + ' peak.  Energy is the area under the power graph: each block is power ' + TIMES + ' time, in kWh for kW and hours.  Charge is the area under the current graph, in Ah for amps and hours.  Average = area ' + DIV + ' width') }, function (L, R) {
    function blocks(n, pw, unit) {
      var list = [];
      for (var j = 0; j < n; j++) list.push([pw(), R.int(1, 16) / 2]);
      return list;
    }
    if (L === 1) {
      var w = R.pick(['avg', 'rms', 'peak']), volt = R.bool(), pk = volt ? R.pick([12, 24, 48, 100, 155.6, 170, 311, 325, 340]) : R.pick([2, 5, 8, 10, 12.5, 15, 20, 25]), u = volt ? 'V' : 'A';
      var thing = volt ? 'voltage' : 'current';
      if (w === 'avg') return number('One half-cycle of a sine ' + thing + ' peaks at ' + num(pk) + ' ' + u + '. Find its average over that half-cycle.' + dpNote(2), 0.637 * pk, { dp: 2, unit: u, v: 'avg', g: { pk: pk } },
        ['Use the rule: the average of half a sine = 0.637 ' + TIMES + ' peak.', 'Multiply: 0.637 ' + TIMES + ' ' + num(pk) + ' = ' + num(0.637 * pk, 2) + ' ' + u + '.']);
      if (w === 'rms') return number('A sine ' + thing + ' peaks at ' + num(pk) + ' ' + u + '. Find its RMS value.' + dpNote(2), 0.707 * pk, { dp: 2, unit: u, v: 'rms', g: { pk: pk } },
        ['Use the rule RMS = 0.707 ' + TIMES + ' peak.', 'Multiply: 0.707 ' + TIMES + ' ' + num(pk) + ' = ' + num(0.707 * pk, 2) + ' ' + u + '.']);
      var rms = volt ? R.pick([12, 24, 48, 110, 230, 240, 400]) : R.pick([1, 2, 5, 10, 13, 16, 20, 32]);
      return number('A sine ' + thing + ' has an RMS value of ' + rms + ' ' + u + '. Find its peak.' + dpNote(1), rms / 0.707, { dp: 1, unit: u, v: 'peak', g: { rms: rms } },
        ['The RMS is 0.707 of the peak, so divide: peak = ' + rms + ' ' + DIV + ' 0.707 = ' + num(rms / 0.707, 1) + ' ' + u + '.']);
    }
    var kW = function () { return R.int(1, 24) / 2; }, amps = function () { return R.pick([2, 4, 5, 8, 10, 15, 20, 25, 40]); }, list, tot, lines, j;
    if (L === 2) {
      var ah = R.bool();
      list = blocks(R.int(2, 3), ah ? amps : kW);
      var u2 = ah ? 'Ah' : 'kWh', each = list.map(function (x) { return x[0] * x[1]; });
      tot = sumOf(each);
      lines = list.map(function (x, k) { return ['First', 'Second', 'Third'][k] + ' block: ' + num(x[0]) + ' ' + TIMES + ' ' + num(x[1]) + ' = ' + num(each[k]) + ' ' + u2 + '.'; });
      lines.unshift('The area under the ' + (ah ? 'current' : 'power') + ' graph is the ' + (ah ? 'charge' : 'energy') + ': add the blocks, each ' + (ah ? 'amps' : 'kW') + ' ' + TIMES + ' hours.');
      lines.push('Add the blocks: ' + plus(each) + ' = ' + num(tot) + ' ' + u2 + '.');
      var said = (ah ? 'A battery supplies ' : 'A load takes ') + andList(list.map(function (x) { return num(x[0]) + (ah ? ' A' : ' kW') + ' for ' + num(x[1]) + ' h'; })) + ', one after another.';
      return number(said + (ah ? ' Find the charge it gives, in Ah.' : ' Find the energy used, in kWh.'), tot, { unit: u2, v: ah ? 'Ah' : 'kWh', g: { list: list } }, lines);
    }
    var w3 = R.pick(['mins', 'avgP', 'ramp']);
    if (w3 === 'ramp') {
      var P = R.int(2, 20) / 2, t1 = R.int(1, 8) / 2, t2 = R.int(1, 8) / 2, tri = 0.5 * t1 * P, box = P * t2;
      return number('A furnace\'s power climbs steadily from 0 to ' + num(P) + ' kW over ' + num(t1) + ' h, then holds at ' + num(P) + ' kW for ' + num(t2) + ' h. Find the energy it uses, in kWh.', tri + box,
        { unit: 'kWh', v: 'ramp', g: { P: P, t1: t1, t2: t2 } },
        ['The energy is the area under the power graph: a triangle, then a rectangle.', 'The climb is a triangle: ½ ' + TIMES + ' ' + num(t1) + ' ' + TIMES + ' ' + num(P) + ' = ' + num(tri) + ' kWh.',
          'The steady part is a rectangle: ' + num(P) + ' ' + TIMES + ' ' + num(t2) + ' = ' + num(box) + ' kWh.', 'Add them: ' + num(tri) + ' + ' + num(box) + ' = ' + num(tri + box) + ' kWh.']);
    }
    var MINS = [6, 12, 15, 18, 30, 36, 45, 90], n = R.int(2, 3);
    list = [];
    for (j = 0; j < n; j++) list.push([kW(), R.pick(MINS)]);
    var hrs = list.map(function (x) { return x[1] / 60; }), en = list.map(function (x, k) { return x[0] * hrs[k]; });
    tot = sumOf(en);
    lines = list.map(function (x, k) { return 'Turn ' + x[1] + ' minutes into hours: ' + x[1] + ' ' + DIV + ' 60 = ' + num(hrs[k]) + ' h, so the block is ' + num(x[0]) + ' ' + TIMES + ' ' + num(hrs[k]) + ' = ' + num(en[k]) + ' kWh.'; });
    lines.push('Add the blocks: ' + plus(en) + ' = ' + (w3 === 'mins' ? num(tot, 2) : num(tot)) + ' kWh.');
    var said3 = 'A pump runs at ' + andList(list.map(function (x) { return num(x[0]) + ' kW for ' + x[1] + ' minutes'; })) + ', one after another.';
    if (w3 === 'mins') return number(said3 + ' Find the energy it uses, in kWh.' + dpNote(2), tot, { dp: 2, unit: 'kWh', v: 'mins', g: { list: list } }, lines);
    var th = sumOf(hrs);
    return number(said3 + ' Find its average power over that time, in kW.' + dpNote(2), tot / th, { dp: 2, unit: 'kW', v: 'avgP', g: { list: list } },
      lines.concat(['Add the times: ' + plus(hrs) + ' = ' + num(th) + ' h.', 'Average = area ' + DIV + ' width: ' + num(tot) + ' ' + DIV + ' ' + num(th) + ' = ' + num(tot / th, 2) + ' kW.']));
  });

  skill('ee-maths', 'ee-first-order', 'Switching transients: ' + 'τ' + ', charging and damping', { calc: true, hint: formula(TAU_ + ' = RC for a capacitor, ' + TAU_ + ' = L ' + DIV + ' R for a coil.  Charging: v = V ' + TIMES + ' (1 ' + MINUS + ' e^{' + MINUS + 't/' + TAU_ + '}).  Emptying: v = V_0 ' + TIMES + ' e^{' + MINUS + 't/' + TAU_ + '}.  A coil\'s current: i = (V ' + DIV + ' R) ' + TIMES + ' (1 ' + MINUS + ' e^{' + MINUS + 't/' + TAU_ + '}).  Series RLC: ' + ZETA + ' = (R ' + DIV + ' 2) ' + TIMES + ' ' + ROOT + '(C ' + DIV + ' L), and below 1 it rings') }, function (L, R) {
    var KOHM = [1, 2.2, 4.7, 10, 22, 47, 100], UFS = [1, 4.7, 10, 22, 47, 100, 220, 470], Rk, uF, tauS, V, n, x, v;
    function rcLines(Rk, uF) {
      var s = Rk * uF / 1000;
      return ['Use the rule ' + TAU_ + ' = RC, with R in ohms and C in farads.', 'Put them in: ' + num(Rk) + ' k' + OHM + ' = ' + trim(Rk * 1000, 3) + ' ' + OHM + ' and ' + num(uF) + ' ' + MU + 'F = ' + sig(uF * 1e-6, 6) + ' F.',
        'Multiply: ' + TAU_ + ' = ' + trim(Rk * 1000, 3) + ' ' + TIMES + ' ' + sig(uF * 1e-6, 6) + ' = ' + sig(s, 6) + ' s.'];
    }
    if (L === 1) {
      var w = R.pick(['rc', 'rl', 'one']);
      if (w === 'rc') {
        Rk = R.pick(KOHM); uF = R.pick(UFS); tauS = Rk * uF / 1000;
        return number('A ' + num(Rk) + ' k' + OHM + ' resistor charges a ' + num(uF) + ' ' + MU + 'F capacitor. Find the time constant, in ms.' + dpNote(1), tauS * 1000, { dp: 1, unit: 'ms', v: 'rc', g: { R: Rk, C: uF } },
          rcLines(Rk, uF).concat([down(tauS, 's', 'ms', 1)]));
      }
      if (w === 'rl') {
        var H = R.pick([0.1, 0.2, 0.5, 1, 2, 5]), ohm = R.pick([4, 5, 8, 10, 12, 20, 24, 40, 48, 50, 100]); tauS = H / ohm;
        return number(an(num(H) + ' H', false) + ' contactor coil has ' + ohm + ' ' + OHM + ' of resistance. Find its time constant, in ms.' + dpNote(1), tauS * 1000, { dp: 1, unit: 'ms', v: 'rl', g: { L: H, R: ohm } },
          ['Use the rule ' + TAU_ + ' = L ' + DIV + ' R: ' + TAU_ + ' = ' + num(H) + ' ' + DIV + ' ' + ohm + ' = ' + sig(tauS, 6) + ' s.', down(tauS, 's', 'ms', 1)]);
      }
      V = R.pick([5, 9, 12, 24, 48, 100]); n = R.pick([1, 2, 3, 5]);
      var chg = R.bool(), e = Math.exp(-n);
      v = chg ? V * (1 - e) : V * e;
      return number(chg ? 'A capacitor charges towards ' + V + ' V from empty. Find its voltage after ' + (n === 1 ? 'one time constant' : n + ' time constants') + '.' + dpNote(2) : 'A capacitor charged to ' + V + ' V empties through a resistor. Find its voltage after ' + (n === 1 ? 'one time constant' : n + ' time constants') + '.' + dpNote(2), v,
        { dp: 2, unit: 'V', v: chg ? 'chg1' : 'dec1', g: { V: V, n: n } },
        chg ? ['Use the rule v = V ' + TIMES + ' (1 ' + MINUS + ' e^{' + MINUS + 't/' + TAU_ + '}), with t ' + DIV + ' ' + TAU_ + ' = ' + n + '.', eLine(n), fromOne(n), 'Multiply: v = ' + V + ' ' + TIMES + ' ' + sig(1 - e, 4) + ' = ' + num(v, 2) + ' V.']
          : ['Use the rule v = V_0 ' + TIMES + ' e^{' + MINUS + 't/' + TAU_ + '}, with t ' + DIV + ' ' + TAU_ + ' = ' + n + '.', eLine(n), 'Multiply: v = ' + V + ' ' + TIMES + ' ' + sig(e, 4) + ' = ' + num(v, 2) + ' V.']);
    }
    if (L === 2) {
      var w2 = R.pick(['chg', 'dec', 'coil']), ms, tauMs;
      if (w2 === 'coil') {
        var H2 = R.pick([0.05, 0.1, 0.2, 0.5, 1, 2]), ohm2 = R.pick([5, 8, 10, 12, 20, 24, 40, 48, 50]), Vc = R.pick([12, 24, 48, 110]);
        tauS = H2 / ohm2; tauMs = tauS * 1000; ms = round(tauMs * R.pick([0.3, 0.5, 0.8, 1, 1.5, 2, 3]), 1); x = ms / tauMs;
        var If = Vc / ohm2, i = If * (1 - Math.exp(-x));
        return number('A ' + Vc + ' V DC supply is switched onto ' + an(num(H2) + ' H', true) + ' coil with ' + ohm2 + ' ' + OHM + ' of resistance. Find the current ' + num(ms) + ' ms later.' + dpNote(3), i,
          { dp: 3, unit: 'A', v: 'coil', g: { V: Vc, L: H2, R: ohm2, ms: ms } },
          ['Use the rule ' + TAU_ + ' = L ' + DIV + ' R: ' + TAU_ + ' = ' + num(H2) + ' ' + DIV + ' ' + ohm2 + ' = ' + sig(tauS, 6) + ' s, which is ' + trim(tauMs, 4) + ' ms.',
            ohmR(Vc, ohm2, 'the final current', If), 'Find t ' + DIV + ' ' + TAU_ + ': ' + num(ms) + ' ' + DIV + ' ' + trim(tauMs, 4) + ' = ' + trim(x, 4) + '.', eLine(x), fromOne(x),
            'Use the rule i = (V ' + DIV + ' R) ' + TIMES + ' (1 ' + MINUS + ' e^{' + MINUS + 't/' + TAU_ + '}): i = ' + trim(If, 4) + ' ' + TIMES + ' ' + sig(1 - Math.exp(-x), 4) + ' = ' + num(i, 3) + ' A.']);
      }
      Rk = R.pick(KOHM); uF = R.pick(UFS); tauMs = Rk * uF; V = R.pick([5, 9, 12, 24, 48]);
      ms = trim(tauMs * R.pick([0.2, 0.5, 0.7, 1.2, 1.5, 2, 2.5, 3]), 1); ms = Number(ms); x = ms / tauMs;
      var e2 = Math.exp(-x), chg2 = w2 === 'chg';
      v = chg2 ? V * (1 - e2) : V * e2;
      var head = rcLines(Rk, uF).concat([down(Rk * uF / 1000, 's', 'ms'), 'Find t ' + DIV + ' ' + TAU_ + ': ' + num(ms) + ' ' + DIV + ' ' + trim(tauMs, 4) + ' = ' + trim(x, 4) + '.', eLine(x)]);
      if (chg2) return number('A ' + V + ' V supply charges an empty ' + num(uF) + ' ' + MU + 'F capacitor through ' + num(Rk) + ' k' + OHM + '. Find its voltage ' + num(ms) + ' ms after switch-on.' + dpNote(2), v,
        { dp: 2, unit: 'V', v: 'chg', g: { V: V, R: Rk, C: uF, ms: ms } },
        head.concat([fromOne(x), 'Use the rule v = V ' + TIMES + ' (1 ' + MINUS + ' e^{' + MINUS + 't/' + TAU_ + '}): v = ' + V + ' ' + TIMES + ' ' + sig(1 - e2, 4) + ' = ' + num(v, 2) + ' V.']));
      return number('A ' + num(uF) + ' ' + MU + 'F capacitor charged to ' + V + ' V empties through a ' + num(Rk) + ' k' + OHM + ' bleeder. Find its voltage ' + num(ms) + ' ms later.' + dpNote(2), v,
        { dp: 2, unit: 'V', v: 'dec', g: { V: V, R: Rk, C: uF, ms: ms } },
        head.concat(['Use the rule v = V_0 ' + TIMES + ' e^{' + MINUS + 't/' + TAU_ + '}: v = ' + V + ' ' + TIMES + ' ' + sig(e2, 4) + ' = ' + num(v, 2) + ' V.']));
    }
    var MH = [1, 2.2, 4.7, 10, 22, 47, 100], UF3 = [1, 2.2, 4.7, 10, 22, 47, 100, 220], mH, Cu, Hh, Cf, z, ohm3;
    var put = function () { return 'Put them in henrys and farads: ' + num(mH) + ' mH = ' + num(Hh) + ' H and ' + num(Cu) + ' ' + MU + 'F = ' + sig(Cf, 6) + ' F.'; };
    if (R.bool()) {
      for (var t = 0; t < 40; t++) { mH = R.pick(MH); Cu = R.pick(UF3); ohm3 = R.int(1, 200); Hh = mH / 1000; Cf = Cu * 1e-6; z = ohm3 / 2 * Math.sqrt(Cf / Hh); if (z > 0.05 && z < 5 && Math.abs(z - 1) > 0.02) break; }
      var q = Cf / Hh, rt = Math.sqrt(q), verdict = z < 1 ? 'Below 1, so it is underdamped: it rings, swinging past its final value before it settles.' : 'Above 1, so it is overdamped: it creeps to its final value without ringing.';
      return number('A series RLC circuit has R = ' + ohm3 + ' ' + OHM + ', L = ' + num(mH) + ' mH and C = ' + num(Cu) + ' ' + MU + 'F. Find its damping ratio ' + ZETA + '.' + dpNote(2), z,
        { dp: 2, v: 'zeta', g: { R: ohm3, L: mH, C: Cu } },
        ['Use the rule ' + ZETA + ' = (R ' + DIV + ' 2) ' + TIMES + ' ' + ROOT + '(C ' + DIV + ' L).', put(), 'Divide: C ' + DIV + ' L = ' + sig(Cf, 6) + ' ' + DIV + ' ' + num(Hh) + ' = ' + sig(q, 5) + '.',
          'Take the root: ' + ROOT + '(' + sig(q, 5) + ') = ' + sig(rt, 5) + '.', 'Halve R: ' + ohm3 + ' ' + DIV + ' 2 = ' + num(ohm3 / 2) + '.', 'Multiply: ' + ZETA + ' = ' + num(ohm3 / 2) + ' ' + TIMES + ' ' + sig(rt, 5) + ' = ' + num(z, 2) + '.', verdict]);
    }
    mH = R.pick(MH); Cu = R.pick(UF3); Hh = mH / 1000; Cf = Cu * 1e-6;
    var q2 = Hh / Cf, rt2 = Math.sqrt(q2), Rc = 2 * rt2;
    return number('A series RLC circuit has L = ' + num(mH) + ' mH and C = ' + num(Cu) + ' ' + MU + 'F. What resistance makes it critically damped, with ' + ZETA + ' = 1, so it settles fastest without ringing?' + dpNote(1), Rc,
      { dp: 1, unit: OHM, v: 'Rc', g: { L: mH, C: Cu } },
      ['Put ' + ZETA + ' = 1 in the rule ' + ZETA + ' = (R ' + DIV + ' 2) ' + TIMES + ' ' + ROOT + '(C ' + DIV + ' L) and turn it round: R = 2 ' + TIMES + ' ' + ROOT + '(L ' + DIV + ' C).', put(),
        'Divide: L ' + DIV + ' C = ' + num(Hh) + ' ' + DIV + ' ' + sig(Cf, 6) + ' = ' + sig(q2, 6) + '.', 'Take the root: ' + ROOT + '(' + sig(q2, 6) + ') = ' + sig(rt2, 6) + '.', 'Double it: R = 2 ' + TIMES + ' ' + sig(rt2, 6) + ' = ' + num(Rc, 1) + ' ' + OHM + '.',
        'With less resistance it rings. With more it creeps.']);
  });
  // "0.5s" or plain "s" for 1: the term with s in a bracket.
  function sT(T) { return Math.abs(T - 1) < 1e-12 ? 's' : trim(T, 4) + 's'; }
  skill('ee-maths', 'ee-laplace', 'Laplace: the s-domain and partial fractions', { calc: true, keys: [MINUS], hint: rule('Swap each part: R stays R, a coil becomes sL, a capacitor becomes 1 ' + DIV + ' sC, and a steady V switched on becomes V ' + DIV + ' s. An RC divider gives H(s) = 1 ' + DIV + ' (sRC + 1), so ' + TAU_ + ' = RC. Table: V ' + DIV + ' s is a steady V, and V ' + DIV + ' (s + a) is V ' + TIMES + ' e^{' + MINUS + 'at}, with a = 1 ' + DIV + ' ' + TAU_ + '. Cover-up: V ' + DIV + ' (s(s + a)) = A ' + DIV + ' s + B ' + DIV + ' (s + a), with A = V ' + DIV + ' a and B = ' + MINUS + 'V ' + DIV + ' a.') }, function (L, R) {
    var V, a, t, x, Rk, uF, RC;
    if (L === 1) {
      var w = R.pick(['tau', 'read', 'pole', 'table', 'sL', 'sC']);
      if (w === 'tau') {
        Rk = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]); uF = R.pick([1, 10, 22, 47, 100, 220]); RC = Rk * uF / 1000;
        return number('An RC circuit has R = ' + num(Rk) + ' k' + OHM + ' and C = ' + num(uF) + ' ' + MU + 'F. Its transfer function is H(s) = 1 ' + DIV + ' (sRC + 1). Find its time constant, in ms.' + dpNote(1), RC * 1000,
          { dp: 1, unit: 'ms', v: 'tau', g: { R: Rk, C: uF } },
          ['In H(s) = 1 ' + DIV + ' (sRC + 1), the number that multiplies s is RC, the time constant.', 'Put R in ohms and C in farads: ' + TAU_ + ' = ' + trim(Rk * 1000, 3) + ' ' + TIMES + ' ' + sig(uF * 1e-6, 6) + ' = ' + sig(RC, 6) + ' s.', down(RC, 's', 'ms', 1)]);
      }
      if (w === 'read') {
        var T = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.22, 0.47, 0.5, 2, 4.7, 10]);
        return number('A circuit\'s transfer function is H(s) = 1 ' + DIV + ' (' + sT(T) + ' + 1). Find its time constant, in seconds.', T, { unit: 's', v: 'read', g: { T: T } },
          ['Match it to H(s) = 1 ' + DIV + ' (sRC + 1): the number that multiplies s is RC, the time constant.', 'So ' + TAU_ + ' = ' + num(T) + ' s.']);
      }
      if (w === 'pole') {
        a = R.pick([2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 200, 500]);
        return number('A switch-on works out as I(s) = ' + R.pick([2, 3, 5, 10]) + ' ' + DIV + ' (s + ' + a + '). Find the time constant of the curve it turns back into, in ms.', 1000 / a, { unit: 'ms', v: 'pole', g: { a: a } },
          ['In a bracket like (s + a), the number added to s is 1 ' + DIV + ' ' + TAU_ + '.', 'Turn it over: ' + TAU_ + ' = 1 ' + DIV + ' ' + a + ' = ' + num(1 / a) + ' s.', down(1 / a, 's', 'ms')]);
      }
      if (w === 'table') {
        V = R.pick([5, 10, 12, 24, 48]); a = R.pick([1, 2, 4, 5, 10, 20]); t = R.pick([0.02, 0.05, 0.1, 0.2, 0.5, 1]); x = a * t;
        if (x > 5) t = 1 / a;
        x = a * t;
        return number('The table turns V ' + DIV + ' (s + a) back into V ' + TIMES + ' e^{' + MINUS + 'at}. A voltage works out as V(s) = ' + V + ' ' + DIV + ' (s + ' + a + '). Find it at t = ' + num(t) + ' s.' + dpNote(2), V * Math.exp(-x),
          { dp: 2, unit: 'V', v: 'table', g: { V: V, a: a, t: t } },
          ['Use the table: ' + V + ' ' + DIV + ' (s + ' + a + ') turns back into ' + V + 'e^{' + MINUS + a + 't}.', 'Put in t = ' + num(t) + ': ' + a + ' ' + TIMES + ' ' + num(t) + ' = ' + trim(x, 4) + '.', eLine(x),
            'Multiply: ' + V + ' ' + TIMES + ' ' + sig(Math.exp(-x), 4) + ' = ' + num(V * Math.exp(-x), 2) + ' V.']);
      }
      var f = R.pick([50, 60]), om = 2 * Math.PI * f, put = 'Put s = j' + OMEGA + ', with ' + OMEGA + ' = 2' + PI + 'f = 2 ' + TIMES + ' ' + PI + ' ' + TIMES + ' ' + f + ' = ' + trim(om, 2) + ' rad/s.';
      if (w === 'sL') {
        var mH = R.pick([10, 20, 50, 100, 200, 500]), H = mH / 1000;
        return number('In the s-domain a coil becomes sL. Putting s = j' + OMEGA + ' gives its AC impedance. Find the size of a ' + mH + ' mH coil\'s impedance on a ' + f + ' Hz supply.' + dpNote(2), om * H,
          { dp: 2, unit: OHM, v: 'sL', g: { L: mH, f: f } },
          [put, 'So sL becomes j' + OMEGA + 'L, whose size is ' + OMEGA + 'L.', mhLine(mH), 'Multiply: ' + OMEGA + 'L = ' + trim(om, 2) + ' ' + TIMES + ' ' + num(H) + ' = ' + num(om * H, 2) + ' ' + OHM + '.']);
      }
      uF = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]);
      return number('In the s-domain a capacitor becomes 1 ' + DIV + ' sC. Putting s = j' + OMEGA + ' gives its AC impedance. Find the size of a ' + num(uF) + ' ' + MU + 'F capacitor\'s impedance on a ' + f + ' Hz supply.' + dpNote(2), 1 / (om * uF * 1e-6),
        { dp: 2, unit: OHM, v: 'sC', g: { C: uF, f: f } },
        [put, 'So 1 ' + DIV + ' sC becomes 1 ' + DIV + ' j' + OMEGA + 'C, whose size is 1 ' + DIV + ' ' + OMEGA + 'C.', uF2F(uF), 'Multiply the bottom: ' + OMEGA + 'C = ' + trim(om, 2) + ' ' + TIMES + ' ' + sig(uF * 1e-6, 6) + ' = ' + sig(om * uF * 1e-6, 5) + '.',
          'Turn it over: 1 ' + DIV + ' ' + sig(om * uF * 1e-6, 5) + ' = ' + num(1 / (om * uF * 1e-6), 2) + ' ' + OHM + '.']);
    }
    if (L === 2) {
      V = R.pick([6, 10, 12, 20, 24, 48, 100]); a = R.pick([0.5, 1, 2, 4, 5, 8, 10, 20, 50]);
      var ask = R.pick(['A', 'B']), who = R.pick(['A capacitor\'s voltage works out as Vc(s) = ', 'A coil\'s current works out as I(s) = ', 'A switch-on works out as F(s) = ']);
      var expr = V + ' ' + DIV + ' (s(s + ' + num(a) + '))', shape = 'Write the shape: ' + expr + ' = A ' + DIV + ' s + B ' + DIV + ' (s + ' + num(a) + ').';
      if (ask === 'A') return number(who + expr + '. Split it into A ' + DIV + ' s + B ' + DIV + ' (s + ' + num(a) + ') by the cover-up rule. Find A.' + dpNote(2), V / a, { dp: 2, v: 'A', g: { V: V, a: a } },
        [shape, 'Find A: cover the s, then put s = 0 in what is left: A = ' + V + ' ' + DIV + ' (0 + ' + num(a) + ') = ' + num(V / a, 2) + '.']);
      return number(who + expr + '. Split it into A ' + DIV + ' s + B ' + DIV + ' (s + ' + num(a) + ') by the cover-up rule. Find B.' + dpNote(2), -V / a, { dp: 2, v: 'B', g: { V: V, a: a } },
        [shape, 'Find B: cover the (s + ' + num(a) + '), then put s = ' + MINUS + num(a) + ' in what is left: B = ' + V + ' ' + DIV + ' (' + MINUS + num(a) + ') = ' + num(-V / a, 2) + '.']);
    }
    var lines, val, g, said;
    if (R.bool()) {
      for (var k = 0; k < 40; k++) {
        Rk = R.pick([1, 2, 5, 10, 20, 50, 100]); uF = R.pick([10, 20, 50, 100, 200]); RC = Rk * uF / 1000; t = R.pick([0.1, 0.2, 0.5, 1, 2, 3, 5]);
        if (RC >= 0.05 && RC <= 5 && t / RC >= 0.1 && t / RC <= 5) break;
      }
      V = R.pick([5, 10, 12, 24, 48]); a = 1 / RC; x = t / RC; val = V * (1 - Math.exp(-x));
      said = 'A ' + V + ' V DC supply is switched onto ' + num(Rk) + ' k' + OHM + ' in series with an empty ' + num(uF) + ' ' + MU + 'F capacitor. Using Laplace, find the capacitor\'s voltage at t = ' + num(t) + ' s.' + dpNote(2);
      g = { V: V, R: Rk, C: uF, t: t };
      lines = ['Swap the supply: ' + V + ' V switched on becomes ' + V + ' ' + DIV + ' s.', 'Find RC: ' + trim(Rk * 1000, 3) + ' ' + TIMES + ' ' + sig(uF * 1e-6, 6) + ' = ' + num(RC) + ' s, so H(s) = 1 ' + DIV + ' (' + sT(RC) + ' + 1).',
        'Multiply by the transfer function: Vc(s) = ' + V + ' ' + DIV + ' (s(' + sT(RC) + ' + 1)).'];
      if (Math.abs(RC - 1) > 1e-12) lines.push('Divide top and bottom by ' + num(RC) + ', so the bracket starts with plain s: Vc(s) = ' + trim(V / RC, 4) + ' ' + DIV + ' (s(s + ' + trim(a, 4) + ')).');
      lines.push('Split it by the cover-up rule: A = ' + trim(V / RC, 4) + ' ' + DIV + ' ' + trim(a, 4) + ' = ' + V + ' and B = ' + MINUS + V + ', so Vc(s) = ' + V + ' ' + DIV + ' s ' + MINUS + ' ' + V + ' ' + DIV + ' (s + ' + trim(a, 4) + ').',
        'Turn each piece back with the table: vc(t) = ' + V + '(1 ' + MINUS + ' e^{' + MINUS + trim(a, 4) + 't}).', 'Put in t = ' + num(t) + ': ' + trim(a, 4) + ' ' + TIMES + ' ' + num(t) + ' = ' + trim(x, 4) + '.', eLine(x), fromOne(x),
        'Multiply: vc = ' + V + ' ' + TIMES + ' ' + sig(1 - Math.exp(-x), 4) + ' = ' + num(val, 2) + ' V.');
      return number(said, val, { dp: 2, unit: 'V', v: 'rc', g: g }, lines);
    }
    var Vd = R.pick([12, 24, 48]), ohm = R.pick([2, 4, 5, 8, 10, 12, 20, 24, 40, 48]), H3 = R.pick([0.1, 0.2, 0.5, 1, 2]), ms;
    a = ohm / H3; ms = R.pick([5, 10, 20, 25, 50, 100, 200]);
    if (a * ms / 1000 > 5) ms = Number(trim(1000 / a, 1)) || 1;
    if (a * ms / 1000 < 0.1) ms = Number(trim(1000 / a, 0));
    t = ms / 1000; x = a * t; val = Vd / ohm * (1 - Math.exp(-x));
    lines = ['Swap the parts: the coil becomes ' + sT(H3) + ' and the supply becomes ' + Vd + ' ' + DIV + ' s.', 'The coil and the resistor in series make one impedance: Z(s) = ' + sT(H3) + ' + ' + ohm + '.',
      'Cover I in the triangle, with Z in R\'s place. V sits over Z, so divide: I(s) = (' + Vd + ' ' + DIV + ' s) ' + DIV + ' (' + sT(H3) + ' + ' + ohm + ') = ' + Vd + ' ' + DIV + ' (s(' + sT(H3) + ' + ' + ohm + ')).'];
    if (Math.abs(H3 - 1) > 1e-12) lines.push('Divide top and bottom by ' + num(H3) + ', so the bracket starts with plain s: I(s) = ' + trim(Vd / H3, 4) + ' ' + DIV + ' (s(s + ' + trim(a, 4) + ')).');
    lines.push('Split it by the cover-up rule: A = ' + trim(Vd / H3, 4) + ' ' + DIV + ' ' + trim(a, 4) + ' = ' + trim(Vd / ohm, 4) + ' and B = ' + MINUS + trim(Vd / ohm, 4) + '.',
      'Turn each piece back with the table: i(t) = ' + trim(Vd / ohm, 4) + '(1 ' + MINUS + ' e^{' + MINUS + trim(a, 4) + 't}).', up(ms, 'ms', 's'), 'Put it in: ' + trim(a, 4) + ' ' + TIMES + ' ' + num(t) + ' = ' + trim(x, 4) + '.', eLine(x), fromOne(x),
      'Multiply: i = ' + trim(Vd / ohm, 4) + ' ' + TIMES + ' ' + sig(1 - Math.exp(-x), 4) + ' = ' + num(val, 3) + ' A.');
    return number('A ' + Vd + ' V DC supply is switched onto ' + an(num(H3) + ' H', true) + ' coil with ' + ohm + ' ' + OHM + ' of resistance. Using Laplace, find the current ' + ms + ' ms later.' + dpNote(3), val,
      { dp: 3, unit: 'A', v: 'rl', g: { V: Vd, R: ohm, L: H3, ms: ms } }, lines);
  });
  skill('ee-maths', 'ee-thd', 'Harmonics and THD', { calc: true, hint: formula('THD = ' + ROOT + '(I_5² + I_7² + …) ' + DIV + ' I_1 ' + TIMES + ' 100%: square each harmonic, add them, take the root, then divide by the fundamental.  The nth harmonic runs at n ' + TIMES + ' the supply frequency.  The total RMS = ' + ROOT + '(I_1² + the harmonics\' squares)') }, function (L, R) {
    var SUP = [['a 400 V, 50 Hz three-phase supply', 50], ['a 440 V, 60 Hz three-phase supply', 60, ', as on many ships'], ['a 400 V, 50 Hz supply', 50]];
    var sup = R.pick(SUP), ORD = [5, 7, 11, 13], I1, hs, n, sq, tot;
    function hLines(hs) {
      sq = hs.map(function (h) { return h[1] * h[1]; }); tot = Math.sqrt(sumOf(sq));
      return ['Square each harmonic: ' + hs.map(function (h) { return num(h[1]) + '² = ' + trim(h[1] * h[1], 4); }).join(', ') + '.', 'Add them: ' + plus(sq.map(function (x) { return round(x, 4); })) + ' = ' + trim(sumOf(sq), 4) + '.',
        'Take the root, for the harmonics together: ' + ROOT + '(' + trim(sumOf(sq), 4) + ') = ' + trim(tot, 4) + ' A.'];
    }
    function said(I1, hs) { return 'A drive on ' + sup[0] + (sup[2] ? sup[2] + ',' : '') + ' draws ' + num(I1) + ' A at the fundamental, with ' + andList(hs.map(function (h) { return num(h[1]) + ' A at the ' + h[0] + 'th harmonic'; })) + ', all RMS.'; }
    if (L === 1) {
      if (R.bool()) {
        n = R.pick([3, 5, 7, 11, 13]);
        return number('A drive runs on ' + sup[0] + (sup[2] || '') + '. At what frequency does its ' + (n === 3 ? '3rd' : n + 'th') + ' harmonic run?', n * sup[1], { unit: 'Hz', v: 'freq', g: { n: n, f: sup[1] } },
          ['The nth harmonic runs at n times the supply frequency: ' + n + ' ' + TIMES + ' ' + sup[1] + ' = ' + (n * sup[1]) + ' Hz.']);
      }
      I1 = R.int(10, 100); var k = R.int(1, Math.max(1, Math.floor(I1 / 15)));
      hs = R.bool() ? [[5, 3 * k], [7, 4 * k]] : [[5, R.int(1, Math.floor(I1 / 3))], [7, R.int(1, Math.floor(I1 / 4))]];
      var l1 = hLines(hs);
      return number(said(I1, hs) + ' Find the current THD.' + dpNote(1), tot / I1 * 100, { dp: 1, unit: '%', v: 'thd', g: { I1: I1, h: hs.map(function (h) { return h[1]; }) } },
        l1.concat(['Divide by the fundamental, and times by 100: ' + trim(tot, 4) + ' ' + DIV + ' ' + num(I1) + ' ' + TIMES + ' 100 = ' + num(tot / I1 * 100, 1) + '%.']));
    }
    if (L === 2) {
      I1 = R.int(20, 200); hs = ORD.slice(0, 3).map(function (o, j) { return [o, round(I1 * R.int(5, 30 - 6 * j) / 100, 1)]; });
      var l2 = hLines(hs), g2 = { I1: I1, h: hs.map(function (h) { return h[1]; }) };
      if (R.bool()) return number(said(I1, hs) + ' Find the harmonics\' RMS current together.' + dpNote(2), tot, { dp: 2, unit: 'A', v: 'hrms', g: g2 },
        l2.slice(0, 2).concat(['Take the root: ' + ROOT + '(' + trim(sumOf(sq), 4) + ') = ' + num(tot, 2) + ' A.']));
      return number(said(I1, hs) + ' Find the current THD.' + dpNote(1), tot / I1 * 100, { dp: 1, unit: '%', v: 'thd', g: g2 },
        l2.concat(['Divide by the fundamental, and times by 100: ' + trim(tot, 4) + ' ' + DIV + ' ' + num(I1) + ' ' + TIMES + ' 100 = ' + num(tot / I1 * 100, 1) + '%.']));
    }
    var w = R.pick(['total', 'missing', 'thd4']);
    I1 = R.int(20, 200);
    if (w === 'missing') {
      var I5 = round(I1 * R.int(10, 30) / 100, 1), thd = R.int(Math.ceil(I5 / I1 * 100) + 3, 45), all = thd / 100 * I1, I7 = Math.sqrt(all * all - I5 * I5);
      return number('A drive on ' + sup[0] + (sup[2] ? sup[2] + ',' : '') + ' draws ' + I1 + ' A at the fundamental and ' + num(I5) + ' A at the 5th harmonic. Its current THD is ' + thd + '%, and the only other harmonic is the 7th. Find the 7th harmonic\'s current.' + dpNote(2), I7,
        { dp: 2, unit: 'A', v: 'missing', g: { I1: I1, I5: I5, thd: thd } },
        ['Find the harmonics together: THD ' + TIMES + ' I_1 = ' + num(thd / 100) + ' ' + TIMES + ' ' + I1 + ' = ' + trim(all, 4) + ' A.', 'The squares add, so I_7² = ' + trim(all, 4) + '² ' + MINUS + ' ' + num(I5) + '² = ' + trim(all * all, 4) + ' ' + MINUS + ' ' + trim(I5 * I5, 4) + ' = ' + trim(all * all - I5 * I5, 4) + '.',
          'Take the root: I_7 = ' + ROOT + '(' + trim(all * all - I5 * I5, 4) + ') = ' + num(I7, 2) + ' A.']);
    }
    hs = ORD.slice(0, w === 'thd4' ? 4 : R.int(2, 3)).map(function (o, j) { return [o, round(I1 * R.int(3, 30 - 6 * j) / 100, 1)]; });
    var l3 = hLines(hs), g3 = { I1: I1, h: hs.map(function (h) { return h[1]; }) };
    if (w === 'thd4') return number(said(I1, hs) + ' Find the current THD.' + dpNote(1), tot / I1 * 100, { dp: 1, unit: '%', v: 'thd', g: g3 },
      l3.concat(['Divide by the fundamental, and times by 100: ' + trim(tot, 4) + ' ' + DIV + ' ' + num(I1) + ' ' + TIMES + ' 100 = ' + num(tot / I1 * 100, 1) + '%.']));
    var T = Math.sqrt(I1 * I1 + sumOf(sq));
    return number(said(I1, hs) + ' A true-RMS clamp meter reads the whole current. What does it show?' + dpNote(2), T, { dp: 2, unit: 'A', v: 'total', g: g3 },
      l3.slice(0, 2).concat(['Each part heats as if it were alone, so the squares add: I² = ' + I1 + '² + ' + trim(sumOf(sq), 4) + ' = ' + trim(I1 * I1 + sumOf(sq), 4) + '.', 'Take the root: I = ' + ROOT + '(' + trim(I1 * I1 + sumOf(sq), 4) + ') = ' + num(T, 2) + ' A.']));
  });

  // Module 14: control and instrumentation.
  skill('ee-ctrl', 'ee-opamp', 'Op-amp gain and output', { calc: true, keys: [MINUS], hint: formula('Non-inverting: gain = 1 + R_f ' + DIV + ' R_1.  Inverting: gain = ' + MINUS + 'R_f ' + DIV + ' R_1, the minus meaning the output is flipped.  V_out = gain ' + TIMES + ' V_in, but the output can never go past the supply rails: it stops there') }, function (L, R) {
    var R1s = [1, 2.2, 4.7, 10, 22, 47], Rfs = [10, 22, 33, 47, 68, 100, 150, 220, 470], R1, Rf, inv, G, Vin, out;
    function pickR() { do { R1 = R.pick(R1s); Rf = R.pick(Rfs); } while (Rf <= R1); }
    function gLine(inv, dp) {
      G = inv ? -Rf / R1 : 1 + Rf / R1;
      return inv ? 'Use the rule gain = ' + MINUS + 'R_f ' + DIV + ' R_1: ' + MINUS + num(Rf) + ' ' + DIV + ' ' + num(R1) + ' = ' + (dp == null ? trim(G, 4) : num(G, dp)) + '.'
        : 'Use the rule gain = 1 + R_f ' + DIV + ' R_1: 1 + ' + num(Rf) + ' ' + DIV + ' ' + num(R1) + ' = ' + (dp == null ? trim(G, 4) : num(G, dp)) + '.';
    }
    function said(inv) { return (inv ? 'An inverting' : 'A non-inverting') + ' amplifier has R_f = ' + num(Rf) + ' k' + OHM + ' and R_1 = ' + num(R1) + ' k' + OHM + '.'; }
    pickR(); inv = R.bool();
    if (L === 1) {
      var gl = gLine(inv, 2);
      return number(said(inv) + ' Find its gain' + (inv ? ', with its sign.' : '.') + dpNote(2), G, { dp: 2, v: 'gain', g: { Rf: Rf, R1: R1, inv: inv } },
        [gl, inv ? 'The minus sign says the output is flipped, opposite in sign to the input.' : 'A non-inverting gain is never below 1.']);
    }
    if (L === 2) {
      var w = R.pick(['out', 'out', 'Rf']);
      if (w === 'Rf') {
        R1 = R.pick([1, 2.2, 4.7, 10, 22]); var gain = R.pick([2, 3, 4, 5, 6, 8, 10, 11, 15, 20, 25, 50]), sig0 = R.pick([0.1, 0.2, 0.25, 0.5, 1]);
        var full = gain * sig0;
        return number('A sensor gives 0 to ' + num(sig0) + ' V. A drive\'s speed input wants 0 to ' + num(full) + ' V. With a non-inverting amplifier and R_1 = ' + num(R1) + ' k' + OHM + ', what R_f is needed, in k' + OHM + '?' + dpNote(1), (gain - 1) * R1,
          { dp: 1, unit: 'k' + OHM, v: 'Rf', g: { gain: gain, R1: R1 } },
          ['Find the gain: ' + num(full) + ' ' + DIV + ' ' + num(sig0) + ' = ' + gain + '.', 'Take away the 1, from gain = 1 + R_f ' + DIV + ' R_1: R_f ' + DIV + ' R_1 = ' + gain + ' ' + MINUS + ' 1 = ' + (gain - 1) + '.',
            'Scale up: R_f = ' + (gain - 1) + ' ' + TIMES + ' ' + num(R1) + ' = ' + num((gain - 1) * R1, 1) + ' k' + OHM + '.']);
      }
      var gl2 = gLine(inv), fit = [0.01, 0.02, 0.05, 0.1, 0.12, 0.2, 0.25, 0.3, 0.5].filter(function (x) { return Math.abs(G) * x <= 12; });
      Vin = (inv ? R.sign() : 1) * R.pick(fit.length ? fit : [0.01]); out = G * Vin;
      return number(said(inv) + ' Its input is ' + num(Vin) + ' V. Find its output, with its sign.' + dpNote(2), out, { dp: 2, unit: 'V', v: 'out', g: { Rf: Rf, R1: R1, inv: inv, Vin: Vin } },
        [gl2, 'Multiply: V_out = ' + trim(G, 4) + ' ' + TIMES + ' ' + bk(Vin) + ' = ' + num(out, 2) + ' V.']);
    }
    var rail = R.pick([12, 15]), w3 = R.pick(['clip', 'clip', 'max']), gl3 = gLine(inv), rl = 'The chip runs from ' + String.fromCharCode(177) + rail + ' V. Take its output as able to swing all the way to those rails.';
    if (w3 === 'max') {
      var vmax = rail / Math.abs(G);
      return number(said(inv) + ' ' + rl + ' What is the biggest input, in mV, it can amplify without the output stopping at a rail?' + dpNote(1), vmax * 1000, { dp: 1, unit: 'mV', v: 'max', g: { Rf: Rf, R1: R1, inv: inv, rail: rail } },
        [gl3, 'The output must stay within ' + rail + ' V either way, so divide the rail by the size of the gain: ' + rail + ' ' + DIV + ' ' + trim(Math.abs(G), 4) + ' = ' + sig(vmax, 6) + ' V.', down(vmax, 'V', 'mV', 1)]);
    }
    Vin = R.sign() * R.pick([0.1, 0.2, 0.25, 0.5, 0.75, 1, 1.5, 2]);
    var ideal = G * Vin, clip = Math.abs(ideal) > rail;
    out = clip ? (ideal > 0 ? rail : -rail) : ideal;
    return number(said(inv) + ' ' + rl + ' Its input is ' + num(Vin) + ' V. Find its output, with its sign.' + dpNote(2), out, { dp: 2, unit: 'V', v: 'clip', g: { Rf: Rf, R1: R1, inv: inv, Vin: Vin, rail: rail } },
      [gl3, 'Multiply: gain ' + TIMES + ' V_in = ' + trim(G, 4) + ' ' + TIMES + ' ' + bk(Vin) + ' = ' + trim(ideal, 4) + ' V.',
        clip ? 'That is past the ' + (ideal > 0 ? '+' : MINUS) + rail + ' V rail, so the output stops there: ' + num(out, 2) + ' V.' : 'That is inside ' + String.fromCharCode(177) + rail + ' V, so the output is ' + num(out, 2) + ' V.']);
  });
  skill('ee-ctrl', 'ee-4-20', 'The 4–20 mA loop', { calc: true, keys: [MINUS], hint: formula('Reading = (I ' + MINUS + ' 4) ' + TIMES + ' span ' + DIV + ' 16 + the bottom of the range, with I in mA and the span = top ' + MINUS + ' bottom: take off the 4 mA, then use rise over run.  Turned round: I = 4 + (reading ' + MINUS + ' bottom) ' + TIMES + ' 16 ' + DIV + ' span.  Across a 250 ' + OHM + ' resistor V = IR, by the VIR triangle, so 4 to 20 mA gives 1 to 5 V') }, function (L, R) {
    var ZERO = [[0, 100, '°C', 'temperature'], [0, 10, 'bar', 'pressure'], [0, 4, 'm', 'level'], [0, 200, '°C', 'temperature'], [0, 16, 'bar', 'pressure'], [0, 6, 'bar', 'pressure'], [0, 150, '°C', 'temperature'], [0, 5, 'm', 'level']];
    var OFF = [[-20, 80, '°C', 'temperature'], [-50, 150, '°C', 'temperature'], [2, 12, 'bar', 'pressure'], [50, 150, '°C', 'temperature'], [1, 6, 'bar', 'pressure'], [-10, 40, '°C', 'temperature'], [0.5, 4.5, 'm', 'level']];
    var rg, lo, hi, u, span, I, val;
    function set(list) { rg = R.pick(list); lo = rg[0]; hi = rg[1]; u = rg[2]; span = hi - lo; }
    function ranged() { return an(rg[3], false) + ' transmitter is ranged ' + num(lo) + ' to ' + num(hi) + ' ' + u + '.'; }
    function toVal(I) {
      val = lo + (I - 4) * span / 16;
      var l = ['Take off the 4 mA: ' + trim(I, 4) + ' ' + MINUS + ' 4 = ' + trim(I - 4, 4) + ' mA.', 'Find the slope, rise over run: ' + num(span) + ' ' + DIV + ' 16 = ' + trim(span / 16, 6) + ' ' + u + ' per mA.',
        'Multiply: ' + trim(I - 4, 4) + ' ' + TIMES + ' ' + trim(span / 16, 6) + ' = ' + (lo ? trim((I - 4) * span / 16, 4) : num(val, 2)) + ' ' + u + '.'];
      if (lo) l.push('Add the bottom of the range: ' + trim((I - 4) * span / 16, 4) + ' + ' + bk(lo) + ' = ' + num(val, 2) + ' ' + u + '.');
      return l;
    }
    function toI(v, last) {
      I = 4 + (v - lo) * 16 / span;
      return ['Take off the bottom of the range: ' + num(v) + ' ' + MINUS + ' ' + bk(lo) + ' = ' + trim(v - lo, 4) + ' ' + u + '.', 'Find the slope, rise over run: 16 ' + DIV + ' ' + num(span) + ' = ' + trim(16 / span, 6) + ' mA per ' + u + '.',
        'Multiply: ' + trim(v - lo, 4) + ' ' + TIMES + ' ' + trim(16 / span, 6) + ' = ' + trim((v - lo) * 16 / span, 4) + ' mA.', 'Add the live zero: 4 + ' + trim((v - lo) * 16 / span, 4) + ' = ' + (last ? num(I, 2) : trim(I, 4)) + ' mA.'];
    }
    if (L === 1) {
      set(ZERO); I = R.int(9, 40) / 2;
      if (R.bool()) {
        var l1 = toVal(I);
        return number(ranged() + ' The loop reads ' + num(I) + ' mA. What ' + rg[3] + ' does that mean?' + dpNote(2), val, { dp: 2, unit: u, v: 'val', g: { lo: lo, hi: hi, I: I } }, l1);
      }
      var A = I / 1000, V = A * 250;
      return number('A 4' + '–' + '20 mA loop reads ' + num(I) + ' mA. At the controller it flows through a 250 ' + OHM + ' resistor. Find the voltage across the resistor.' + dpNote(2), V, { dp: 2, unit: 'V', v: 'V', g: { I: I } },
        [up(I, 'mA', 'A'), 'Cover V in the triangle. I and R sit side by side, so multiply: V = ' + num(A) + ' ' + TIMES + ' 250 = ' + num(V, 2) + ' V.']);
    }
    if (L === 2) {
      set(OFF);
      if (R.bool()) {
        I = R.int(41, 199) / 10;
        var l2 = toVal(I);
        return number(ranged() + ' The loop reads ' + num(I) + ' mA. What ' + rg[3] + ' does that mean?' + dpNote(2), val, { dp: 2, unit: u, v: 'val', g: { lo: lo, hi: hi, I: I } }, l2);
      }
      var v2 = round(lo + span * R.int(1, 19) / 20, 2), l3 = toI(v2, true);
      return number(ranged() + ' What current does it send when the ' + rg[3] + ' is ' + num(v2) + ' ' + u + '?' + dpNote(2), I, { dp: 2, unit: 'mA', v: 'mA', g: { lo: lo, hi: hi, v: v2 } }, l3);
    }
    set(R.bool() ? ZERO : OFF);
    if (R.bool()) {
      var Vr = R.int(105, 495) / 100, Ia = Vr / 250, Im = Ia * 1000;
      var l4 = toVal(Im);
      return number(ranged() + ' At the controller its loop current flows through a 250 ' + OHM + ' resistor, which has ' + num(Vr) + ' V across it. What ' + rg[3] + ' does that mean?' + dpNote(2), val,
        { dp: 2, unit: u, v: 'Vval', g: { lo: lo, hi: hi, V: Vr } },
        ['Cover I in the triangle. V sits over R, so divide: I = ' + num(Vr) + ' ' + DIV + ' 250 = ' + sig(Ia, 6) + ' A.', down(Ia, 'A', 'mA')].concat(l4));
    }
    var v3 = round(lo + span * R.int(1, 19) / 20, 2), l5 = toI(v3), Vo = I / 1000 * 250;
    return number(ranged() + ' At the controller its loop current flows through a 250 ' + OHM + ' resistor. What voltage does the controller see when the ' + rg[3] + ' is ' + num(v3) + ' ' + u + '?' + dpNote(2), Vo,
      { dp: 2, unit: 'V', v: 'valV', g: { lo: lo, hi: hi, v: v3 } },
      l5.concat([up(I, 'mA', 'A'), 'Cover V in the triangle. I and R sit side by side, so multiply: V = ' + trim(I / 1000, 6) + ' ' + TIMES + ' 250 = ' + num(Vo, 2) + ' V.']));
  });
  skill('ee-ctrl', 'ee-closed-loop', 'Closed-loop gain and steady error', { calc: true, hint: formula('Closed-loop gain = G ' + DIV + ' (1 + GH).  With H = 1 and a gain K round the loop: output = setpoint ' + TIMES + ' K ' + DIV + ' (1 + K), and the error left = setpoint ' + MINUS + ' output.  Blocks in series multiply') }, function (L, R) {
    var SP = [[1000, 'rpm', 'A motor speed loop'], [1500, 'rpm', 'A motor speed loop'], [1800, 'rpm', 'A pump speed loop'], [80, '°C', 'A temperature loop'], [60, '°C', 'A tank temperature loop'], [5, 'bar', 'A pressure loop'], [3, 'm', 'A tank level loop']];
    var sp = R.pick(SP), S = sp[0], u = sp[1], G, H, K, cl, out, err;
    function clLines(G, H, dp) {
      cl = G / (1 + G * H);
      return ['Multiply round the loop: GH = ' + num(G) + ' ' + TIMES + ' ' + num(H) + ' = ' + num(round(G * H, 6)) + '.', 'Add 1: 1 + GH = ' + num(round(1 + G * H, 6)) + '.',
        'Use the rule G ' + DIV + ' (1 + GH): ' + num(G) + ' ' + DIV + ' ' + num(round(1 + G * H, 6)) + ' = ' + (dp == null ? trim(cl, 5) : num(cl, dp)) + '.'];
    }
    if (L === 1) {
      if (R.bool()) {
        G = R.pick([4, 9, 10, 19, 20, 24, 49, 50, 99, 100, 200]); H = R.pick([1, 1, 0.5, 0.2, 0.1, 0.05]);
        return number('A loop has a forward gain G = ' + G + ' and a feedback gain H = ' + num(H) + '. Find its closed-loop gain.' + dpNote(3), G / (1 + G * H), { dp: 3, v: 'cl', g: { G: G, H: H } }, clLines(G, H, 3));
      }
      K = R.pick([4, 9, 19, 24, 49, 99]); out = S * K / (1 + K);
      return number(sp[2] + ' has a gain of ' + K + ' round the loop, with the feedback taken as 1. Its setpoint is ' + num(S) + ' ' + u + '. Where does the output settle?' + dpNote(1), out, { dp: 1, unit: u, v: 'out', g: { S: S, K: K } },
        clLines(K, 1).concat(['Scale the setpoint: ' + trim(cl, 5) + ' ' + TIMES + ' ' + num(S) + ' = ' + num(out, 1) + ' ' + u + '.']));
    }
    if (L === 2) {
      K = R.int(3, 200); out = S * K / (1 + K); err = S - out;
      var w = R.pick(['out', 'err', 'pct']), said = sp[2] + ' has a gain of ' + K + ' round the loop, with the feedback taken as 1. Its setpoint is ' + num(S) + ' ' + u + '.';
      if (w === 'out') return number(said + ' Where does the output settle?' + dpNote(2), out, { dp: 2, unit: u, v: 'out', g: { S: S, K: K } },
        clLines(K, 1).concat(['Scale the setpoint: ' + trim(cl, 5) + ' ' + TIMES + ' ' + num(S) + ' = ' + num(out, 2) + ' ' + u + '.']));
      if (w === 'err') return number(said + ' How far short of the setpoint does it settle?' + dpNote(2), err, { dp: 2, unit: u, v: 'err', g: { S: S, K: K } },
        clLines(K, 1).concat(['Scale the setpoint: ' + trim(cl, 5) + ' ' + TIMES + ' ' + num(S) + ' = ' + trim(out, 4) + ' ' + u + '.', 'Take it from the setpoint: ' + num(S) + ' ' + MINUS + ' ' + trim(out, 4) + ' = ' + num(err, 2) + ' ' + u + '.']));
      return number(said + ' What error is left, as a percentage of the setpoint?' + dpNote(2), 100 / (1 + K), { dp: 2, unit: '%', v: 'pct', g: { K: K } },
        ['With the feedback taken as 1, the error left is setpoint ' + DIV + ' (1 + K).', 'Add 1: 1 + K = ' + (1 + K) + '.', 'As a percentage: 100 ' + DIV + ' ' + (1 + K) + ' = ' + num(100 / (1 + K), 2) + '%.']);
    }
    var w3 = R.pick(['series', 'halve', 'Kfor']);
    if (w3 === 'series') {
      var G1 = R.pick([2, 4, 5, 8, 10, 20]), G2 = R.pick([1.5, 2, 2.5, 4, 5, 10]); H = R.pick([1, 0.5, 0.2, 0.1]); G = round(G1 * G2, 6);
      var cls = G / (1 + G * H);
      return number('A controller of gain ' + num(G1) + ' drives a plant of gain ' + num(G2) + ', in series. The sensor feeds back a gain H = ' + num(H) + '. Find the closed-loop gain.' + dpNote(3), cls, { dp: 3, v: 'series', g: { G1: G1, G2: G2, H: H } },
        ['Blocks in series multiply: G = ' + num(G1) + ' ' + TIMES + ' ' + num(G2) + ' = ' + num(G) + '.'].concat(clLines(G, H, 3)));
    }
    if (w3 === 'halve') {
      K = R.pick([20, 40, 50, 60, 80, 100, 150, 200]); var o1 = S * K / (1 + K), o2 = S * (K / 2) / (1 + K / 2);
      return number(sp[2] + ' has a gain of ' + K + ' round the loop, with the feedback taken as 1, and a setpoint of ' + num(S) + ' ' + u + '. Wear halves the gain to ' + (K / 2) + '. By how much does the settled output fall?' + dpNote(2), o1 - o2,
        { dp: 2, unit: u, v: 'halve', g: { S: S, K: K } },
        ['Before: ' + num(S) + ' ' + TIMES + ' ' + K + ' ' + DIV + ' (1 + ' + K + ') = ' + trim(o1, 4) + ' ' + u + '.', 'After: ' + num(S) + ' ' + TIMES + ' ' + (K / 2) + ' ' + DIV + ' (1 + ' + (K / 2) + ') = ' + trim(o2, 4) + ' ' + u + '.',
          'Take one from the other: ' + trim(o1, 4) + ' ' + MINUS + ' ' + trim(o2, 4) + ' = ' + num(o1 - o2, 2) + ' ' + u + '.', 'Halving the gain hardly moves it. That is what feedback is for.']);
    }
    var e = R.pick([0.5, 1, 2, 4, 5, 10, 20, 25]);
    return number(sp[2] + ' has the feedback taken as 1. What gain K round the loop leaves an error of just ' + num(e) + '% of the setpoint?', 100 / e - 1, { v: 'Kfor', g: { e: e } },
      ['The error left is setpoint ' + DIV + ' (1 + K), so as a share it is 1 ' + DIV + ' (1 + K).', 'Turn it round: 1 + K = 100 ' + DIV + ' ' + num(e) + ' = ' + num(100 / e) + '.', 'Take away the 1: K = ' + num(100 / e) + ' ' + MINUS + ' 1 = ' + num(100 / e - 1) + '.']);
  });
  skill('ee-ctrl', 'ee-zn', 'Ziegler–Nichols tuning', { calc: true, hint: formula('Ziegler' + '–' + 'Nichols, closed loop: Kp = 0.6 ' + TIMES + ' Ku, Ti = Tu ' + DIV + ' 2, Td = Tu ' + DIV + ' 8.  Where a controller asks for gains: Ki = Kp ' + DIV + ' Ti and Kd = Kp ' + TIMES + ' Td') }, function (L, R) {
    var Ku = R.int(4, 40) / 2, Tu = R.int(2, 60) / 2, Kp = 0.6 * Ku, Ti = Tu / 2, Td = Tu / 8;
    var said = 'With only P acting, a loop\'s swings hold steady at Kp = ' + num(Ku) + ', with peaks ' + num(Tu) + ' s apart.';
    var kpL = 'Find Kp: Kp = 0.6 ' + TIMES + ' Ku = 0.6 ' + TIMES + ' ' + num(Ku) + ' = ' + num(round(Kp, 6)) + '.';
    var tiL = 'Find Ti: Ti = Tu ' + DIV + ' 2 = ' + num(Tu) + ' ' + DIV + ' 2 = ' + num(Ti) + ' s.', tdL = 'Find Td: Td = Tu ' + DIV + ' 8 = ' + num(Tu) + ' ' + DIV + ' 8 = ' + num(Td) + ' s.';
    var tdL2 = 'Find Td: Td = Tu ' + DIV + ' 8 = ' + num(Tu) + ' ' + DIV + ' 8 = ' + num(Td, 2) + ' s.', tiL2 = 'Find Ti: Ti = Tu ' + DIV + ' 2 = ' + num(Tu) + ' ' + DIV + ' 2 = ' + num(Ti, 2) + ' s.';
    var read = 'So the critical gain Ku = ' + num(Ku) + ' and the swing\'s period Tu = ' + num(Tu) + ' s.';
    if (L === 1) {
      var w = R.pick(['Kp', 'Ti', 'Td']);
      if (w === 'Kp') return number(said + ' By Ziegler' + '–' + 'Nichols, find Kp.', round(Kp, 6), { v: 'Kp', g: { Ku: Ku, Tu: Tu } }, [read, kpL]);
      if (w === 'Ti') return number(said + ' By Ziegler' + '–' + 'Nichols, find the integral time Ti, in seconds.', Ti, { unit: 's', v: 'Ti', g: { Ku: Ku, Tu: Tu } }, [read, tiL]);
      return number(said + ' By Ziegler' + '–' + 'Nichols, find the derivative time Td, in seconds.', Td, { unit: 's', v: 'Td', g: { Ku: Ku, Tu: Tu } }, [read, tdL]);
    }
    var head = [read], g = { Ku: Ku, Tu: Tu };
    if (L === 3) {
      var n = R.int(3, 6), span = Tu * (n - 1);
      said = 'With only P acting, a loop\'s swings hold steady at Kp = ' + num(Ku) + '. From the 1st peak to the ' + n + (n === 3 ? 'rd' : 'th') + ' takes ' + num(span) + ' s.';
      head = ['From the 1st peak to the ' + n + (n === 3 ? 'rd' : 'th') + ' is ' + (n - 1) + ' swings, so Tu = ' + num(span) + ' ' + DIV + ' ' + (n - 1) + ' = ' + num(Tu) + ' s.', 'The critical gain Ku = ' + num(Ku) + '.'];
      g = { Ku: Ku, span: span, n: n };
    }
    var ask = R.pick(L === 3 ? ['Ki', 'Kd', 'Ti', 'Td'] : ['Ki', 'Kd']);
    if (ask === 'Ti') return number(said + ' By Ziegler' + '–' + 'Nichols, find the integral time Ti, in seconds.' + dpNote(2), Ti, { dp: 2, unit: 's', v: 'Ti', g: g }, head.concat([tiL2]));
    if (ask === 'Td') return number(said + ' By Ziegler' + '–' + 'Nichols, find the derivative time Td, in seconds.' + dpNote(2), Td, { dp: 2, unit: 's', v: 'Td', g: g }, head.concat([tdL2]));
    if (ask === 'Ki') return number(said + ' By Ziegler' + '–' + 'Nichols, find the integral gain Ki, per second.' + dpNote(2), Kp / Ti, { dp: 2, v: 'Ki', g: g },
      head.concat([kpL, tiL, 'Turn Ti into Ki: Ki = Kp ' + DIV + ' Ti = ' + num(round(Kp, 6)) + ' ' + DIV + ' ' + num(Ti) + ' = ' + num(Kp / Ti, 2) + ' per second.']));
    return number(said + ' By Ziegler' + '–' + 'Nichols, find the derivative gain Kd, in seconds.' + dpNote(2), Kp * Td, { dp: 2, unit: 's', v: 'Kd', g: g },
      head.concat([kpL, tdL, 'Turn Td into Kd: Kd = Kp ' + TIMES + ' Td = ' + num(round(Kp, 6)) + ' ' + TIMES + ' ' + num(Td) + ' = ' + num(Kp * Td, 2) + ' s.']));
  });

  // Module 15: power systems.
  function kvName(kV) { return kV < 1 ? num(round(kV * 1000, 6)) + ' V' : num(kV) + ' kV'; }
  function zbLine(kV, S, where) {
    var z = kV * kV / S;
    return 'Find the base impedance' + (where ? ' at ' + where : '') + ': Z_base = ' + num(kV) + '² ' + DIV + ' ' + num(S) + ' = ' + trim(kV * kV, 4) + ' ' + DIV + ' ' + num(S) + ' = ' + trim(z, 6) + ' ' + OHM + '.';
  }
  var COVER_PU = 'Cover per unit in the triangle. Actual sits over base, so divide: ', COVER_ACT = 'Cover actual in the triangle. Per unit and base sit side by side, so multiply: ';
  skill('ee-psys', 'ee-per-unit', 'The per-unit system', { calc: true, hint: formula('Z_base = kV² ' + DIV + ' MVA, with the line kV and the three-phase MVA.  Per unit = actual ' + DIV + ' base: a triangle with actual on top.  A nameplate per cent ' + DIV + ' 100 is per unit on its own rating.  To move it onto your base, go to ohms on its own base, then back on yours') }, function (L, R) {
    var HV = [11, 33, 6.6, 3.3], LV = [0.4, 0.44], SB = [0.5, 1, 2, 2.5, 5, 10, 20], kV, S, zb, pu, ohm;
    if (L === 1) {
      var w = R.pick(['zb', 'pu', 'back']);
      if (w === 'zb') {
        var lv = R.bool(); kV = R.pick(lv ? LV : HV); S = R.pick(lv ? [0.5, 1, 2, 2.5] : SB); zb = kV * kV / S;
        if (lv) return number('A network uses a ' + num(S) + ' MVA power base. Find the base impedance at ' + kvName(kV) + ', in m' + OHM + '.' + dpNote(2), zb * 1000, { dp: 2, unit: 'm' + OHM, v: 'zb', g: { kV: kV, S: S } },
          ['Use the line voltage in kV: ' + kvName(kV) + ' = ' + num(kV) + ' kV.', zbLine(kV, S), down(zb, OHM, 'm' + OHM, 2)]);
        return number('A network uses a ' + num(S) + ' MVA power base. Find the base impedance at ' + kvName(kV) + '.' + dpNote(2), zb, { dp: 2, unit: OHM, v: 'zb', g: { kV: kV, S: S } }, [zbLine(kV, S).replace(trim(zb, 6) + ' ' + OHM + '.', num(zb, 2) + ' ' + OHM + '.')]);
      }
      kV = R.pick([11, 33, 6.6]); S = R.pick([0.5, 1, 2, 2.5, 5]); zb = Number(trim(kV * kV / S, 6)); pu = R.int(5, 300) / 1000; ohm = Math.max(0.01, round(pu * zb, 2));
      if (w === 'pu') return number('At ' + kvName(kV) + ' the base impedance is ' + num(zb) + ' ' + OHM + '. A line there is ' + num(ohm) + ' ' + OHM + '. Find it in per unit.' + dpNote(3), ohm / zb, { dp: 3, unit: 'per unit', v: 'pu', g: { zb: zb, ohm: ohm } },
        [COVER_PU + 'per unit = ' + num(ohm) + ' ' + DIV + ' ' + num(zb) + ' = ' + num(ohm / zb, 3) + '.']);
      return number('At ' + kvName(kV) + ' the base impedance is ' + num(zb) + ' ' + OHM + '. A line there is ' + num(pu) + ' per unit. Find it in ohms.' + dpNote(3), pu * zb, { dp: 3, unit: OHM, v: 'back', g: { zb: zb, pu: pu } },
        [COVER_ACT + 'ohms = ' + num(pu) + ' ' + TIMES + ' ' + num(zb) + ' = ' + num(pu * zb, 3) + ' ' + OHM + '.']);
    }
    if (L === 2) {
      kV = R.pick(HV); S = R.pick([0.5, 0.8, 1, 1.5, 2, 2.5]); zb = kV * kV / S;
      var pl = R.int(5, 100) / 1000; ohm = Math.max(0.01, round(pl * zb, 2)); pl = ohm / zb;
      if (R.bool()) return number('A ' + kvName(kV) + ' line has an impedance of ' + num(ohm) + ' ' + OHM + '. On a ' + num(S) + ' MVA base, find it in per unit.' + dpNote(3), pl, { dp: 3, unit: 'per unit', v: 'line', g: { kV: kV, S: S, ohm: ohm } },
        [zbLine(kV, S, kvName(kV)), COVER_PU + num(ohm) + ' ' + DIV + ' ' + trim(zb, 6) + ' = ' + num(pl, 3) + ' per unit.']);
      var lo = R.pick(LV), z = R.pick([4, 4.5, 5, 5.5, 6, 6.25]), zt = z / 100, tot = pl + zt, zl = lo * lo / S, back = tot * zl;
      var said = 'A ' + kvName(kV) + ' line of ' + num(ohm) + ' ' + OHM + ' feeds a ' + num(S) + ' MVA, ' + kvName(kV) + ' to ' + kvName(lo) + ' transformer of ' + num(z) + '% impedance. Use the transformer\'s rating as the power base.';
      var lines = [zbLine(kV, S, kvName(kV)), 'Convert the line. ' + COVER_PU + num(ohm) + ' ' + DIV + ' ' + trim(zb, 6) + ' = ' + trim(pl, 5) + ' per unit.',
        'Convert the transformer: ' + num(z) + ' ' + DIV + ' 100 = ' + num(zt) + ' per unit. Its rating is the base, so that is all.'];
      if (R.bool()) return number(said + ' Find the total impedance from the line to the ' + kvName(lo) + ' board, in per unit.' + dpNote(3), tot, { dp: 3, unit: 'per unit', v: 'tot', g: { kV: kV, S: S, ohm: ohm, z: z } },
        lines.concat(['Add them: ' + trim(pl, 5) + ' + ' + num(zt) + ' = ' + num(tot, 3) + ' per unit.']));
      return number(said + ' Find that total impedance in ohms as seen at the ' + kvName(lo) + ' board, in m' + OHM + '.' + dpNote(2), back * 1000, { dp: 2, unit: 'm' + OHM, v: 'ohm', g: { kV: kV, lo: lo, S: S, ohm: ohm, z: z } },
        lines.concat(['Add them: ' + trim(pl, 5) + ' + ' + num(zt) + ' = ' + trim(tot, 5) + ' per unit.', zbLine(lo, S, kvName(lo)), 'Convert back. ' + COVER_ACT + trim(tot, 5) + ' ' + TIMES + ' ' + trim(zl, 6) + ' = ' + sig(back, 6) + ' ' + OHM + '.',
          down(back, OHM, 'm' + OHM, 2)]));
    }
    var gen = R.bool(), So = gen ? R.pick([0.5, 1, 1.5, 2, 2.5, 3]) : R.pick([0.25, 0.315, 0.5, 0.8, 1.6, 2.5]), Sn, old, kVo;
    do { Sn = R.pick([1, 2, 5, 10]); } while (Sn === So);
    if (gen) { kVo = R.pick([0.44, 3.3, 6.6, 11]); old = R.int(10, 25) / 100; }
    else { kVo = R.pick(LV); old = R.pick([4, 4.5, 5, 5.5, 6, 6.25, 8]) / 100; }
    var zo = kVo * kVo / So, zn = kVo * kVo / Sn, ohms = old * zo, nw = ohms / zn;
    var said3 = gen ? 'A ' + num(So) + ' MVA, ' + kvName(kVo) + ' generator has a reactance of ' + num(old) + ' per unit on its own rating.' : 'A ' + num(So) + ' MVA, ' + kvName(kVo) + ' transformer has an impedance of ' + num(round(old * 100, 4)) + '% on its own rating.';
    return number(said3 + ' Your study uses a ' + Sn + ' MVA base at ' + kvName(kVo) + '. Find its impedance in per unit on your base.' + dpNote(3), nw, { dp: 3, unit: 'per unit', v: 'rebase', g: { So: So, Sn: Sn, kV: kVo, old: old } },
      (gen ? [] : ['Turn its per cent into per unit: ' + num(round(old * 100, 4)) + ' ' + DIV + ' 100 = ' + num(old) + ' per unit.']).concat([
        'Find its own base impedance: ' + num(kVo) + '² ' + DIV + ' ' + num(So) + ' = ' + trim(zo, 6) + ' ' + OHM + '.', 'Go to ohms. ' + COVER_ACT + num(old) + ' ' + TIMES + ' ' + trim(zo, 6) + ' = ' + trim(ohms, 6) + ' ' + OHM + '.',
        'Find your base impedance: ' + num(kVo) + '² ' + DIV + ' ' + Sn + ' = ' + trim(zn, 6) + ' ' + OHM + '.', 'Come back on your base. ' + COVER_PU + trim(ohms, 6) + ' ' + DIV + ' ' + trim(zn, 6) + ' = ' + num(nw, 3) + ' per unit.',
        'The same sum written another way: new per unit = old per unit ' + TIMES + ' (new MVA ' + DIV + ' old MVA) = ' + num(old) + ' ' + TIMES + ' (' + Sn + ' ' + DIV + ' ' + num(So) + ') = ' + num(nw, 3) + '.']));
  });
  skill('ee-psys', 'ee-fault-level', 'Fault current and fault level', { calc: true, hint: formula('Fault current in per unit = 1 ' + DIV + ' Z_pu, with Z the total back to the source.  Base current I = S ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L): MVA over kV gives kA.  Fault level in MVA = S_base ' + DIV + ' Z_pu.  A transformer of z% lets through 100 ' + DIV + ' z times its full-load current') }, function (L, R) {
    var r3 = trim(RT3, 4);
    function iLine(S, kV, dp) { var I = S / (RT3 * kV); return 'Use the rule I = S ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L), with S in MVA and V_L in kV to give kA: I = ' + num(S) + ' ' + DIV + ' (' + r3 + ' ' + TIMES + ' ' + num(kV) + ') = ' + (dp == null ? sig(I, 6) : num(I, dp)) + ' kA.'; }
    var S, kV, z, Z, list, I;
    if (L === 1) {
      var w = R.pick(['times', 'pu', 'base']);
      if (w === 'times') {
        z = R.pick([4, 4.5, 5, 5.5, 6, 6.25, 8, 10]);
        return number('A transformer has ' + num(z) + '% impedance and is fed from a stiff supply. A dead short at its terminals draws how many times its full-load current?' + dpNote(1), 100 / z, { dp: 1, v: 'times', g: { z: z } },
          ['Full-load current drops ' + num(z) + '% of the voltage across the transformer. A dead short drops the whole 100% there.', 'Divide: 100 ' + DIV + ' ' + num(z) + ' = ' + num(100 / z, 1) + ' times full load.']);
      }
      if (w === 'pu') {
        Z = R.int(4, 50) / 200;
        return number('The total impedance from a source to a fault is ' + num(Z) + ' per unit. Taking the voltage before the fault as 1 per unit, find the fault current in per unit.' + dpNote(2), 1 / Z, { dp: 2, unit: 'per unit', v: 'pu', g: { Z: Z } },
          ['Use the rule I = 1 ' + DIV + ' Z, both in per unit: I = 1 ' + DIV + ' ' + num(Z) + ' = ' + num(1 / Z, 2) + ' per unit.']);
      }
      S = R.pick([0.5, 1, 1.5, 2, 2.5]); kV = R.pick([0.4, 0.44, 3.3, 6.6, 11]); I = S / (RT3 * kV);
      return number('Find the base current for a ' + num(S) + ' MVA base at ' + kvName(kV) + ', in amps.' + dpNote(1), I * 1000, { dp: 1, unit: 'A', v: 'base', g: { S: S, kV: kV } }, [iLine(S, kV), down(I, 'kA', 'A', 1)]);
    }
    if (L === 2) {
      var w2 = R.pick(['tx', 'level', 'kA']);
      if (w2 === 'tx') {
        S = R.pick([0.5, 0.8, 1, 1.5, 2]); kV = R.pick([0.4, 0.44]); z = R.pick([4, 4.5, 5, 5.5, 6, 6.25]); I = S / (RT3 * kV);
        return number('A ' + num(S) + ' MVA, ' + kvName(kV) + ' transformer of ' + num(z) + '% impedance is fed from a stiff supply. Find the fault current for a three-phase short at its terminals, in kA.' + dpNote(2), I * 100 / z,
          { dp: 2, unit: 'kA', v: 'tx', g: { S: S, kV: kV, z: z } },
          ['Find its full-load current. ' + iLine(S, kV), 'Find how many times full load it lets through: 100 ' + DIV + ' ' + num(z) + ' = ' + trim(100 / z, 4) + '.', 'Multiply: ' + trim(100 / z, 4) + ' ' + TIMES + ' ' + sig(I, 5) + ' = ' + num(I * 100 / z, 2) + ' kA.']);
      }
      if (w2 === 'level') {
        S = R.pick([1, 2, 5, 10, 100]); list = [R.int(1, 20) / 1000 * (S >= 10 ? 10 : 1), R.int(5, 60) / 1000, R.pick([0.04, 0.05, 0.06])].slice(R.int(0, 1));
        Z = sumOf(list);
        return number('On a ' + S + ' MVA base, the impedances from a source to a fault are ' + andList(list.map(function (x) { return num(x); })) + ' per unit, in series. Find the fault level, in MVA.' + dpNote(1), S / Z,
          { dp: 1, unit: 'MVA', v: 'level', g: { S: S, list: list } },
          ['Add up the chain: Z = ' + plus(list) + ' = ' + num(round(Z, 6)) + ' per unit.', 'Use the rule fault level = S_base ' + DIV + ' Z: ' + S + ' ' + DIV + ' ' + num(round(Z, 6)) + ' = ' + num(S / Z, 1) + ' MVA.']);
      }
      var hv = R.bool(); kV = hv ? R.pick([3.3, 6.6, 11, 33]) : R.pick([0.4, 0.44]); var FL = hv ? R.pick([50, 100, 150, 250, 350, 500, 750]) : R.pick([10, 15, 20, 25, 30]);
      return number('The fault level at a ' + kvName(kV) + ' busbar is ' + FL + ' MVA. Find the fault current, in kA.' + dpNote(2), FL / (RT3 * kV), { dp: 2, unit: 'kA', v: 'kA', g: { FL: FL, kV: kV } }, [iLine(FL, kV, 2)]);
    }
    S = R.pick([0.5, 0.8, 1, 1.5, 2]); var hk = R.pick([6.6, 11, 33]), lk = R.pick([0.4, 0.44]), GF = R.pick([100, 150, 200, 250, 350, 500]), pl = R.int(2, 40) / 1000;
    z = R.pick([4, 4.5, 5, 5.5, 6, 6.25]);
    var zg = S / GF, zt = z / 100; Z = zg + pl + zt;
    var said = 'The grid\'s fault level at a ' + kvName(hk) + ' busbar is ' + GF + ' MVA. From it, a line of ' + num(pl) + ' per unit feeds a ' + num(S) + ' MVA, ' + kvName(hk) + ' to ' + kvName(lk) + ' transformer of ' + num(z) + '% impedance. Use the transformer\'s rating as the base.';
    var lines = ['Turn the grid\'s fault level into an impedance. Run the rule backwards: Z = S_base ' + DIV + ' fault level = ' + num(S) + ' ' + DIV + ' ' + GF + ' = ' + sig(zg, 5) + ' per unit.',
      'Turn the transformer\'s per cent into per unit: ' + num(z) + ' ' + DIV + ' 100 = ' + num(zt) + ' per unit.', 'Add up the chain: Z = ' + sig(zg, 5) + ' + ' + num(pl) + ' + ' + num(zt) + ' = ' + sig(Z, 5) + ' per unit.'];
    if (R.bool()) return number(said + ' Find the fault level at the ' + kvName(lk) + ' board, in MVA.' + dpNote(2), S / Z, { dp: 2, unit: 'MVA', v: 'chainMVA', g: { S: S, GF: GF, pl: pl, z: z } },
      lines.concat(['Use the rule fault level = S_base ' + DIV + ' Z: ' + num(S) + ' ' + DIV + ' ' + sig(Z, 5) + ' = ' + num(S / Z, 2) + ' MVA.']));
    var Ib = S / (RT3 * lk), Ipu = 1 / Z;
    return number(said + ' Find the fault current for a three-phase short at the ' + kvName(lk) + ' board, in kA.' + dpNote(2), Ipu * Ib, { dp: 2, unit: 'kA', v: 'chain', g: { S: S, GF: GF, pl: pl, z: z, kV: lk } },
      lines.concat(['Find the fault current in per unit: I = 1 ' + DIV + ' ' + sig(Z, 5) + ' = ' + trim(Ipu, 4) + ' per unit.', 'Find the base current at ' + kvName(lk) + '. ' + iLine(S, lk), 'Convert to kA: ' + trim(Ipu, 4) + ' ' + TIMES + ' ' + sig(Ib, 5) + ' = ' + num(Ipu * Ib, 2) + ' kA.']));
  });
  // The IEC standard inverse curve at TMS 1: t = 0.14 ÷ (M^{0.02} − 1), worked in two lines, to 3 places.
  function siT(M) { return round(0.14 / (Math.pow(M, 0.02) - 1), 3); }
  function siX(M) { return 0.14 / (Math.pow(M, 0.02) - 1); }
  function siLines(M, who) {
    var p = Math.pow(M, 0.02);
    return ['Raise ' + (who ? who + '\'s' : 'the') + ' multiple to the power 0.02: ' + trim(M, 4) + '^{0.02} = ' + sig(p, 6) + '.', 'Find ' + (who ? who + '\'s' : 'the') + ' time at TMS 1: 0.14 ' + DIV + ' (' + sig(p, 6) + ' ' + MINUS + ' 1) = ' + trim(siT(M), 3) + ' s.'];
  }
  var CTS = [[200, 1], [300, 1], [400, 1], [600, 1], [800, 5], [1000, 1], [1600, 1], [2000, 1], [600, 5], [1200, 5]];
  skill('ee-psys', 'ee-idmt', 'IDMT relay trip times', { calc: true, keys: [MINUS], hint: formula('Multiple of setting M = fault current ' + DIV + ' setting, both on the same side of the CT.  Standard inverse: t = TMS ' + TIMES + ' 0.14 ' + DIV + ' (M^{0.02} ' + MINUS + ' 1).  The easy way: time = TMS ' + TIMES + ' the time at TMS 1.  Check: at M = 10 and TMS 1 it is about 3 s') }, function (L, R) {
    var SET = [100, 150, 200, 250, 300, 400, 500, 600, 800], TMS = function () { return R.int(1, 20) / 20; }, set, M, F, tms, t1;
    function check(M, t1) {
      if (Math.abs(M - 10) < 0.05) return 'Check: at M = 10 the curve gives about 3 s, and so does this.';
      return 'Check: at M = 10 it is about 3 s. A ' + (M < 10 ? 'smaller multiple waits longer' : 'bigger multiple trips sooner') + ', so ' + trim(t1, 3) + ' s makes sense.';
    }
    function fault(set) { var m = R.int(15, 200) / 10; return Math.round(set * m / 10) * 10; }
    if (L === 1) {
      var w = R.pick(['M', 'tms', 'ct']);
      if (w === 'M') {
        set = R.pick(SET); F = fault(set); M = F / set;
        return number('An IDMT relay is set to ' + set + ' A. A fault draws ' + num(F) + ' A through its breaker. Find its multiple of setting, M.' + dpNote(2), M, { dp: 2, v: 'M', g: { set: set, F: F } },
          ['Use M = fault current ' + DIV + ' setting: M = ' + num(F) + ' ' + DIV + ' ' + set + ' = ' + num(M, 2) + '.']);
      }
      if (w === 'tms') {
        M = R.int(15, 200) / 10; t1 = round(0.14 / (Math.pow(M, 0.02) - 1), 2); tms = TMS();
        return number('At a fault\'s multiple of setting, a standard inverse relay\'s curve gives ' + num(t1) + ' s at TMS 1. The relay is set at TMS ' + num(tms) + '. Find its trip time.' + dpNote(2), tms * t1, { dp: 2, unit: 's', v: 'tms', g: { t1: t1, tms: tms } },
          ['Time scales with the TMS: time = TMS ' + TIMES + ' the time at TMS 1.', 'Multiply: ' + num(tms) + ' ' + TIMES + ' ' + num(t1) + ' = ' + num(tms * t1, 2) + ' s.']);
      }
      var ct = R.pick(CTS), rs = ct[1] === 1 ? R.pick([0.5, 0.75, 0.8, 1, 1.25]) : R.pick([2.5, 4, 5, 6]);
      F = Math.round(ct[0] / ct[1] * rs * R.int(15, 200) / 10 / 10) * 10; var Ir = F * ct[1] / ct[0]; M = Ir / rs;
      return number('A relay on ' + an(ct[0] + '/' + ct[1], true) + ' CT is set at ' + num(rs) + ' A. A fault draws ' + num(F) + ' A in the line. Find the relay\'s multiple of setting, M.' + dpNote(2), M, { dp: 2, v: 'ct', g: { a: ct[0], b: ct[1], rs: rs, F: F } },
        ['Find the relay\'s current. The CT divides by ' + ct[0] + ' ' + DIV + ' ' + ct[1] + ' = ' + num(ct[0] / ct[1]) + ': ' + num(F) + ' ' + DIV + ' ' + num(ct[0] / ct[1]) + ' = ' + trim(Ir, 4) + ' A.', 'Use M = relay current ' + DIV + ' setting: M = ' + trim(Ir, 4) + ' ' + DIV + ' ' + num(rs) + ' = ' + num(M, 2) + '.']);
    }
    var ruleL = 'Use the rule t = TMS ' + TIMES + ' 0.14 ' + DIV + ' (M^{0.02} ' + MINUS + ' 1). Work the part at TMS 1 first.';
    if (L === 2) {
      set = R.pick(SET); F = fault(set); M = F / set; tms = TMS(); t1 = siX(M);
      return number('A standard inverse IDMT relay is set to ' + set + ' A at TMS ' + num(tms) + '. A fault draws ' + num(F) + ' A through its breaker. Find its trip time.' + dpNote(2), tms * t1, { dp: 2, unit: 's', v: 'time', g: { set: set, F: F, tms: tms } },
        ['Find the multiple of setting: M = ' + num(F) + ' ' + DIV + ' ' + set + ' = ' + trim(M, 4) + '.', ruleL].concat(siLines(M), [check(M, t1), 'Multiply by the TMS: ' + num(tms) + ' ' + TIMES + ' ' + trim(t1, 3) + ' = ' + num(tms * t1, 2) + ' s.']));
    }
    function relay(ct) {
      var rs = ct[1] === 1 ? R.pick([0.5, 0.75, 0.8, 1, 1.25]) : R.pick([2.5, 4, 5, 6]);
      return { a: ct[0], b: ct[1], rs: rs, prim: ct[0] / ct[1] * rs };
    }
    if (R.bool()) {
      var rl = relay(R.pick(CTS)); tms = TMS();
      F = Math.round(rl.prim * R.int(15, 200) / 10 / 10) * 10; var Ir2 = F * rl.b / rl.a; M = Ir2 / rl.rs; t1 = siX(M);
      return number('A standard inverse relay on ' + an(rl.a + '/' + rl.b, true) + ' CT is set at ' + num(rl.rs) + ' A and TMS ' + num(tms) + '. A fault draws ' + num(F) + ' A in the line. Find its trip time.' + dpNote(2), tms * t1,
        { dp: 2, unit: 's', v: 'ctTime', g: { a: rl.a, b: rl.b, rs: rl.rs, F: F, tms: tms } },
        ['Find the relay\'s current: ' + num(F) + ' ' + DIV + ' ' + num(rl.a / rl.b) + ' = ' + trim(Ir2, 4) + ' A.', 'Find the multiple: M = ' + trim(Ir2, 4) + ' ' + DIV + ' ' + num(rl.rs) + ' = ' + trim(M, 4) + '.', ruleL].concat(siLines(M),
          [check(M, t1), 'Multiply by the TMS: ' + num(tms) + ' ' + TIMES + ' ' + trim(t1, 3) + ' = ' + num(tms * t1, 2) + ' s.']));
    }
    var fd, ic, Mf, Mi;
    for (var k = 0; k < 40; k++) {
      fd = relay(R.pick(CTS.slice(0, 5))); ic = relay(R.pick(CTS.slice(4)));
      F = Math.round(fd.prim * R.int(40, 200) / 10 / 100) * 100; Mf = F / fd.prim; Mi = F / ic.prim;
      if (ic.prim > fd.prim && Mf <= 20 && Mi >= 1.5 && Mf >= 2) break;
    }
    if (!(ic.prim > fd.prim && Mf <= 20 && Mi >= 1.5 && Mf >= 2)) { fd = { a: 400, b: 1, rs: 1, prim: 400 }; ic = { a: 2000, b: 1, rs: 1, prim: 2000 }; F = 8000; Mf = 20; Mi = 4; }
    var Tf = R.pick([0.05, 0.1, 0.15, 0.2]), Ti = R.pick([0.2, 0.25, 0.3, 0.4, 0.5]), tf = Tf * siX(Mf), ti = Ti * siX(Mi);
    return number('A fault draws ' + num(F) + ' A through a feeder breaker and the incomer above it. The feeder\'s relay is on ' + an(fd.a + '/' + fd.b, true) + ' CT, set at ' + num(fd.rs) + ' A and TMS ' + num(Tf) + '. The incomer\'s is on ' + an(ic.a + '/' + ic.b, true) + ' CT, set at ' + num(ic.rs) + ' A and TMS ' + num(Ti) + '. Both are standard inverse. How many seconds after the feeder does the incomer\'s relay finish its wait? Give a negative answer if it would finish first.' + dpNote(2), ti - tf,
      { dp: 2, unit: 's', v: 'race', g: { F: F, fd: fd, ic: ic, Tf: Tf, Ti: Ti } },
      ['Find the feeder relay\'s multiple: its setting is ' + num(fd.rs) + ' ' + TIMES + ' ' + num(fd.a / fd.b) + ' = ' + num(fd.prim) + ' A in the line, so M = ' + num(F) + ' ' + DIV + ' ' + num(fd.prim) + ' = ' + trim(Mf, 4) + '.'].concat(siLines(Mf, 'the feeder'),
        ['The feeder\'s time: ' + num(Tf) + ' ' + TIMES + ' ' + trim(siT(Mf), 3) + ' = ' + trim(tf, 4) + ' s.',
          'Find the incomer relay\'s multiple: its setting is ' + num(ic.rs) + ' ' + TIMES + ' ' + num(ic.a / ic.b) + ' = ' + num(ic.prim) + ' A in the line, so M = ' + num(F) + ' ' + DIV + ' ' + num(ic.prim) + ' = ' + trim(Mi, 4) + '.'], siLines(Mi, 'the incomer'),
        ['The incomer\'s time: ' + num(Ti) + ' ' + TIMES + ' ' + trim(siT(Mi), 3) + ' = ' + trim(ti, 4) + ' s.', 'Take one from the other: ' + trim(ti, 4) + ' ' + MINUS + ' ' + trim(tf, 4) + ' = ' + num(ti - tf, 2) + ' s.',
          ti - tf >= 0.4 ? 'That is at least a 0.4 s margin, so the feeder clears the fault first.' : ti - tf > 0 ? 'The feeder still finishes first, but by less than a 0.4 s margin: the incomer\'s TMS should go up.' : 'The incomer would finish first, so they do not discriminate: its TMS must go up.']));
  });
  skill('ee-psys', 'ee-grading', 'Grading two relays', { calc: true, hint: rule('The upstream relay must wait for the downstream time + the grading margin, 0.4 s unless you are told otherwise. Its TMS = that time ' + DIV + ' its time at TMS 1, rounded up to the relay\'s next step of 0.05. Then its time = TMS ' + TIMES + ' its time at TMS 1, and the gap = the upstream time ' + MINUS + ' the downstream time.') }, function (L, R) {
    function up05(x) { return round(Math.ceil(x / 0.05 - 1e-9) * 0.05, 2); }
    var TA = R.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), mg = R.pick([0.4, 0.4, 0.4, 0.3, 0.35]), mgSaid = mg === 0.4 ? 'Use a grading margin of 0.4 s.' : 'Use a grading margin of ' + num(mg) + ' s.';
    var t1A, t1B, need, tms, tA, tB, Ma, Mb;
    var rnd = 'Round up to the next 0.05, to keep the gap: TMS = ';
    if (L === 1) {
      if (R.bool()) {
        t1A = round(0.14 / (Math.pow(R.int(40, 200) / 10, 0.02) - 1), 2); tA = TA * t1A; need = tA + mg;
        return number('Relay A trips a feeder breaker at TMS ' + num(TA) + '. For a fault just past it, its curve gives ' + num(t1A) + ' s at TMS 1. Relay B, above it, must wait a grading margin of ' + num(mg) + ' s longer. What time must relay B take?' + dpNote(2), need,
          { dp: 2, unit: 's', v: 'need', g: { TA: TA, t1A: t1A, mg: mg } },
          ['Work out A\'s time: ' + num(TA) + ' ' + TIMES + ' ' + num(t1A) + ' = ' + trim(tA, 4) + ' s.', 'Add the margin: B needs ' + trim(tA, 4) + ' + ' + num(mg) + ' = ' + num(need, 2) + ' s.']);
      }
      need = R.int(10, 30) / 20; t1B = round(0.14 / (Math.pow(R.int(20, 80) / 10, 0.02) - 1), 2); tms = up05(need / t1B);
      return number('Relay B must trip in ' + num(need) + ' s for a fault. At that fault current its curve gives ' + num(t1B) + ' s at TMS 1. Its TMS sets in steps of 0.05. What TMS do you set?', tms, { v: 'tms', g: { need: need, t1B: t1B } },
        ['Turn the rule round: TMS = time needed ' + DIV + ' its time at TMS 1 = ' + num(need) + ' ' + DIV + ' ' + num(t1B) + ' = ' + trim(need / t1B, 4) + '.', rnd + num(tms) + '.']);
    }
    var ask = R.pick(['tms', 'tB', 'gap']), lines, said, g;
    if (L === 2) {
      Ma = R.int(40, 200) / 10; Mb = Ma * R.int(40, 80) / 100;
      t1A = round(0.14 / (Math.pow(Ma, 0.02) - 1), 2); t1B = round(0.14 / (Math.pow(Mb, 0.02) - 1), 2);
      said = 'Relay A on a feeder is at TMS ' + num(TA) + '. Relay B on the incomer above it is to be set. For the biggest fault both see, their curves give ' + num(t1A) + ' s for A and ' + num(t1B) + ' s for B at TMS 1. ' + mgSaid;
      g = { TA: TA, t1A: t1A, t1B: t1B, mg: mg, ask: ask };
      lines = [];
    } else {
      var sA = R.pick([100, 150, 200, 250, 300, 400]), sB, F;
      for (var k = 0; k < 40; k++) { sB = sA * R.pick([1.5, 2, 2.5, 3, 4]); F = Math.round(sA * R.int(40, 200) / 10 / 50) * 50; Ma = F / sA; Mb = F / sB; if (Mb >= 1.5 && Ma <= 20 && Ma >= 4) break; }
      if (!(Mb >= 1.5 && Ma <= 20 && Ma >= 4)) { sB = sA * 2; F = sA * 10; Ma = 10; Mb = 5; }
      t1A = siT(Ma); t1B = siT(Mb);
      said = 'Relay A trips a feeder breaker. It is set to ' + sA + ' A at TMS ' + num(TA) + '. Relay B trips the incomer above it and is set to ' + num(sB) + ' A. The biggest fault both see is ' + num(F) + ' A. Both are standard inverse, t = TMS ' + TIMES + ' 0.14 ' + DIV + ' (M^{0.02} ' + MINUS + ' 1). ' + mgSaid;
      g = { TA: TA, sA: sA, sB: sB, F: F, mg: mg, ask: ask };
      lines = ['Find each multiple. A: M = ' + num(F) + ' ' + DIV + ' ' + sA + ' = ' + trim(Ma, 4) + '. B: M = ' + num(F) + ' ' + DIV + ' ' + num(sB) + ' = ' + trim(Mb, 4) + '.'].concat(siLines(Ma, 'A'), siLines(Mb, 'B'));
    }
    tA = TA * t1A; need = tA + mg; tms = up05(need / t1B); tB = tms * t1B;
    lines = lines.concat(['Work out A\'s time: ' + num(TA) + ' ' + TIMES + ' ' + trim(t1A, 3) + ' = ' + trim(tA, 4) + ' s.', 'Add the margin: B needs ' + trim(tA, 4) + ' + ' + num(mg) + ' = ' + trim(need, 4) + ' s.',
      'Turn the rule round: TMS = ' + trim(need, 4) + ' ' + DIV + ' ' + trim(t1B, 3) + ' = ' + trim(need / t1B, 4) + '.', rnd + num(tms) + '.']);
    if (ask === 'tms') return number(said + ' Its TMS sets in steps of 0.05. What TMS does relay B need?', tms, { v: 'tms' + L, g: g }, lines);
    lines.push('Work out B\'s time: ' + num(tms) + ' ' + TIMES + ' ' + trim(t1B, 3) + ' = ' + (ask === 'tB' ? num(tB, 2) : trim(tB, 4)) + ' s.');
    if (ask === 'tB') return number(said + ' Its TMS sets in steps of 0.05. Set it, then find relay B\'s trip time for that fault.' + dpNote(2), tB, { dp: 2, unit: 's', v: 'tB' + L, g: g }, lines);
    return number(said + ' Its TMS sets in steps of 0.05. Set it, then find the gap between the two trip times.' + dpNote(2), tB - tA, { dp: 2, unit: 's', v: 'gap' + L, g: g },
      lines.concat(['Take one from the other: ' + trim(tB, 4) + ' ' + MINUS + ' ' + trim(tA, 4) + ' = ' + num(tB - tA, 2) + ' s, at least the ' + num(mg) + ' s margin.']));
  });

  // Module 16: design and capstone.
  skill('ee-design', 'ee-max-demand', 'Maximum demand and line current', { calc: true, hint: formula('A motor\'s input = its output ' + DIV + ' its efficiency.  Maximum demand = each group\'s load ' + TIMES + ' its share running at once, added up.  Three-phase: I = P ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' pf).  Single-phase at unity power factor: I = P ' + DIV + ' V, by the triangle') }, function (L, R) {
    var light = R.pick([1, 1.5, 2, 2.5, 3, 4]), heat = R.pick([3, 4.5, 6, 9, 12]), sock = R.pick([4, 6, 8, 10, 12]), share = R.pick([0.25, 0.3, 0.4, 0.5]);
    var out = R.pick([2.2, 4, 5.5, 7.5, 11, 15, 18.5, 22]), eff = R.pick([0.82, 0.84, 0.85, 0.86, 0.88, 0.9, 0.92]), pin = out / eff, md;
    var motor = 'a compressor motor rated ' + num(out) + ' kW at the shaft, ' + num(eff * 100) + '% efficient';
    var inLine = function (dp) { return 'Turn the motor\'s plate figure into input: ' + num(out) + ' ' + DIV + ' ' + num(eff) + ' = ' + (dp == null ? trim(pin, 4) : num(pin, dp)) + ' kW.'; };
    if (L === 1) {
      var w = R.pick(['input', 'conn', 'share']);
      if (w === 'input') return number('A motor\'s plate says ' + num(out) + ' kW at the shaft and ' + num(eff * 100) + '% efficiency. What power does it take from the supply, for the load schedule?' + dpNote(2), pin, { dp: 2, unit: 'kW', v: 'input', g: { out: out, eff: eff } },
        ['The plate gives the output. Use the rule input = output ' + DIV + ' efficiency, with the efficiency as a decimal: ' + num(eff * 100) + '% = ' + num(eff) + '.', inLine(2)]);
      if (w === 'conn') {
        var wh = R.pick([3, 6, 9]), list = [light, heat, sock, wh];
        return number('A workshop has lighting of ' + num(light) + ' kW, heaters of ' + num(heat) + ' kW, sockets for ' + num(sock) + ' kW of hand tools and a ' + wh + ' kW water heater. Find its connected load.', sumOf(list), { unit: 'kW', v: 'conn', g: { list: list } },
          ['The connected load is every load at full power, added up: ' + plus(list) + ' = ' + num(sumOf(list)) + ' kW.']);
      }
      return number('A workshop\'s sockets serve ' + num(sock) + ' kW of hand tools. You judge that a share of ' + num(share) + ' runs at once. What do the sockets add to the maximum demand?', sock * share, { unit: 'kW', v: 'share', g: { sock: sock, share: share } },
        ['Multiply the group by its share: ' + num(sock) + ' ' + TIMES + ' ' + num(share) + ' = ' + num(sock * share) + ' kW.']);
    }
    md = light + heat + sock * share + pin;
    var said = 'A workshop has lighting of ' + num(light) + ' kW and heaters of ' + num(heat) + ' kW, both with a share of 1; sockets for ' + num(sock) + ' kW of hand tools, with a share of ' + num(share) + '; and ' + motor + ', with a share of 1.';
    var lines = [inLine(), 'Multiply each group by its share: ' + num(light) + ' ' + TIMES + ' 1 = ' + num(light) + ', ' + num(heat) + ' ' + TIMES + ' 1 = ' + num(heat) + ', ' + num(sock) + ' ' + TIMES + ' ' + num(share) + ' = ' + num(sock * share) + ' and ' + trim(pin, 4) + ' ' + TIMES + ' 1 = ' + trim(pin, 4) + ' kW.'];
    if (L === 2) {
      if (R.bool()) return number(said + ' Find its maximum demand.' + dpNote(2), md, { dp: 2, unit: 'kW', v: 'md', g: { light: light, heat: heat, sock: sock, share: share, out: out, eff: eff } },
        lines.concat(['Add them for the maximum demand: ' + num(light) + ' + ' + num(heat) + ' + ' + num(sock * share) + ' + ' + trim(pin, 4) + ' = ' + num(md, 2) + ' kW.']));
      var conn = light + heat + sock + pin;
      return number(said + ' Find its connected load, before diversity.' + dpNote(2), conn, { dp: 2, unit: 'kW', v: 'conn2', g: { light: light, heat: heat, sock: sock, out: out, eff: eff } },
        [inLine(), 'Add every load at full power: ' + num(light) + ' + ' + num(heat) + ' + ' + num(sock) + ' + ' + trim(pin, 4) + ' = ' + num(conn, 2) + ' kW.']);
    }
    lines.push('Add them for the maximum demand: ' + num(light) + ' + ' + num(heat) + ' + ' + num(sock * share) + ' + ' + trim(pin, 4) + ' = ' + trim(md, 4) + ' kW.');
    if (R.bool()) {
      var V = R.pick([400, 440]), pf = R.pick([1, 0.95, 0.9, 0.85]), W = md * 1000, I = W / (RT3 * V * pf);
      return number(said + ' It has a ' + V + ' V three-phase supply, and the demand\'s power factor is taken as ' + num(pf) + '. Find its maximum demand current per line.' + dpNote(1), I,
        { dp: 1, unit: 'A', v: 'I3', g: { light: light, heat: heat, sock: sock, share: share, out: out, eff: eff, V: V, pf: pf } },
        lines.concat(['Turn kW into W. Going down a rung, multiply by 1000: ' + trim(md, 4) + ' ' + TIMES + ' 1000 = ' + trim(W, 1) + ' W.',
          'Use the rule I = P ' + DIV + ' (' + ROOT + '3 ' + TIMES + ' V_L ' + TIMES + ' pf): I = ' + trim(W, 1) + ' ' + DIV + ' (' + trim(RT3, 4) + ' ' + TIMES + ' ' + V + ' ' + TIMES + ' ' + num(pf) + ') = ' + num(I, 1) + ' A.']));
    }
    var lt = R.pick([0.5, 1, 1.5, 2]), sk = R.pick([3, 4, 6, 8]), sh = R.pick([0.3, 0.4, 0.5]), shw = R.pick([7.5, 8.5, 9.5, 10.5]), mds = lt + sk * sh + shw, Ws = mds * 1000, Is = Ws / 230;
    return number('A single-phase 230 V supply feeds lighting of ' + num(lt) + ' kW and a shower of ' + num(shw) + ' kW, both with a share of 1, and sockets for ' + num(sk) + ' kW with a share of ' + num(sh) + '. Taking unity power factor, find the maximum demand current.' + dpNote(1), Is,
      { dp: 1, unit: 'A', v: 'I1', g: { lt: lt, sk: sk, sh: sh, shw: shw } },
      ['Multiply each group by its share: ' + num(lt) + ' ' + TIMES + ' 1 = ' + num(lt) + ', ' + num(shw) + ' ' + TIMES + ' 1 = ' + num(shw) + ' and ' + num(sk) + ' ' + TIMES + ' ' + num(sh) + ' = ' + num(round(sk * sh, 6)) + ' kW.',
        'Add them for the maximum demand: ' + num(lt) + ' + ' + num(shw) + ' + ' + num(round(sk * sh, 6)) + ' = ' + num(round(mds, 6)) + ' kW.', 'Turn kW into W. Going down a rung, multiply by 1000: ' + num(round(mds, 6)) + ' ' + TIMES + ' 1000 = ' + num(round(Ws, 3)) + ' W.',
        'Cover I in the triangle. P sits over V, so divide: I = ' + num(round(Ws, 3)) + ' ' + DIV + ' 230 = ' + num(Is, 1) + ' A.']);
  });
  skill('ee-design', 'ee-adiabatic', 'The adiabatic check', { calc: true, hint: formula('S = ' + ROOT + '(I² ' + TIMES + ' t) ' + DIV + ' k, in mm², with I in amps and t in seconds.  The fault current from the loop: I = U_0 ' + DIV + ' Zs, by the VIR triangle.  Round S up to the next standard size.  Turned round: t = (k ' + TIMES + ' S ' + DIV + ' I)²') }, function (L, R) {
    var K = [115, 143, 76, 100], k = R.pick(K), T = [0.1, 0.2, 0.4, 0.8, 1, 5], t = R.pick(T), SIZES = [1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50], I, Zs, top, S;
    var kSaid = 'Say k = ' + k + ' for this conductor.';
    function sLines(I, t, dp) {
      top = Math.sqrt(I * I * t); S = top / k;
      return ['Use the rule S = ' + ROOT + '(I² ' + TIMES + ' t) ' + DIV + ' k.', 'Work the top: ' + ROOT + '(' + trim(I, 2) + ' ' + TIMES + ' ' + trim(I, 2) + ' ' + TIMES + ' ' + num(t) + ') = ' + ROOT + '(' + trim(I * I * t, 2) + ') = ' + trim(top, 2) + '.',
        'Divide by k: ' + trim(top, 2) + ' ' + DIV + ' ' + k + ' = ' + (dp == null ? trim(S, 4) : num(S, dp)) + ' mm².'];
    }
    function zLine() { I = 230 / Zs; return 'Find the fault current. Cover I in the triangle, with Zs in R\'s place. U_0 sits over Zs, so divide: I = 230 ' + DIV + ' ' + num(Zs) + ' = ' + trim(I, 2) + ' A.'; }
    if (L === 1) {
      I = R.int(4, 60) * 25;
      return number('A fault draws ' + num(I) + ' A, and the protective device clears it in ' + num(t) + ' s. ' + kSaid + ' Find the smallest safe size of protective conductor.' + dpNote(2), Math.sqrt(I * I * t) / k,
        { dp: 2, unit: 'mm²', v: 'S', g: { I: I, t: t, k: k } }, sLines(I, t, 2));
    }
    Zs = R.int(4, 50) / 20;
    var said = 'On a 230 V circuit, U_0 = 230 V and the measured Zs is ' + num(Zs) + ' ' + OHM + '. The device clears a fault in ' + num(t) + ' s. ' + kSaid;
    if (L === 2) {
      var zl = zLine();
      return number(said + ' Find the smallest safe size of protective conductor.' + dpNote(2), Math.sqrt(I * I * t) / k, { dp: 2, unit: 'mm²', v: 'Szs', g: { Zs: Zs, t: t, k: k } }, [zl].concat(sLines(I, t, 2)));
    }
    var zl3 = zLine();
    if (R.bool()) {
      var l3 = sLines(I, t), std = SIZES.filter(function (x) { return x >= S - 1e-9; })[0];
      return number(said + ' Standard sizes are ' + andList(SIZES.map(function (x) { return num(x); })) + ' mm². What is the smallest standard size that passes?', std, { unit: 'mm²', v: 'std', g: { Zs: Zs, t: t, k: k } },
        [zl3].concat(l3, ['Round up to the next standard size: ' + num(std) + ' mm².']));
    }
    var fit = [1, 1.5, 2.5, 4, 6, 10].filter(function (x) { var q = Math.pow(k * x / I, 2); return q >= 0.1 && q <= 10; });
    if (!fit.length) { Zs = 1; k = 115; fit = [2.5]; zl3 = zLine(); kSaid = 'Say k = 115 for this conductor.'; said = 'On a 230 V circuit, U_0 = 230 V and the measured Zs is 1 ' + OHM + '. ' + kSaid; }
    var Sg = R.pick(fit), ks = k * Sg, r = ks / I, tm = r * r;
    return number(said.replace(' The device clears a fault in ' + num(t) + ' s.', '') + ' The protective conductor is ' + num(Sg) + ' mm². What is the longest clearing time it can stand?' + dpNote(2), tm, { dp: 2, unit: 's', v: 'tmax', g: { Zs: Zs, k: k, S: Sg } },
      [zl3, 'Turn the rule round: t = (k ' + TIMES + ' S ' + DIV + ' I)².', 'Multiply: k ' + TIMES + ' S = ' + k + ' ' + TIMES + ' ' + num(Sg) + ' = ' + num(ks) + '.', 'Divide by I: ' + num(ks) + ' ' + DIV + ' ' + trim(I, 2) + ' = ' + trim(r, 4) + '.',
        'Square it: t = ' + trim(r, 4) + '² = ' + num(tm, 2) + ' s.']);
  });
  skill('ee-design', 'ee-mtbf', 'MTBF and failures a year', { calc: true, hint: formula('Failures a year = units ' + TIMES + ' running hours a year ' + DIV + ' MTBF.  MTBF = total running hours ' + DIV + ' failures.  Running day and night is 24 ' + TIMES + ' 365 = 8760 hours a year.  An MTBF is an average over many units, not a service life') }, function (L, R) {
    var MTBF = [50000, 80000, 100000, 150000, 200000, 250000, 300000, 500000], m = R.pick(MTBF), N = R.int(5, 40) * 5, hrs, tot, f;
    var yr = 'Find the hours in a year: 24 ' + TIMES + ' 365 = 8760 hours.';
    var kit = R.pick(['power supplies', 'contactors', 'drives', 'insulation monitors', 'UPS units']);
    if (L === 1) {
      tot = N * 8760; f = tot / m;
      return number('A site has ' + N + ' ' + kit + ', each with an MTBF of ' + num(m) + ' hours. They run day and night. How many failures should you expect in a year?' + dpNote(2), f, { dp: 2, v: 'fail', g: { N: N, m: m, h: 8760 } },
        [yr, 'Find the total running hours: ' + N + ' ' + TIMES + ' 8760 = ' + num(tot) + ' hours.', 'Divide by the MTBF: ' + num(tot) + ' ' + DIV + ' ' + num(m) + ' = ' + num(f, 2) + ' failures a year.']);
    }
    if (L === 2) {
      if (R.bool()) {
        var hd = R.pick([8, 10, 12, 16, 20]), dy = R.pick([250, 300, 365]); hrs = hd * dy; tot = N * hrs; f = tot / m;
        return number('A plant has ' + N + ' ' + kit + ', each with an MTBF of ' + num(m) + ' hours. They run ' + hd + ' hours a day, ' + dy + ' days a year. How many failures should you expect in a year?' + dpNote(2), f, { dp: 2, v: 'fail', g: { N: N, m: m, h: hrs } },
          ['Find each one\'s running hours in a year: ' + hd + ' ' + TIMES + ' ' + dy + ' = ' + num(hrs) + ' hours.', 'Find the total running hours: ' + N + ' ' + TIMES + ' ' + num(hrs) + ' = ' + num(tot) + ' hours.', 'Divide by the MTBF: ' + num(tot) + ' ' + DIV + ' ' + num(m) + ' = ' + num(f, 2) + ' failures a year.']);
      }
      var Y = R.int(1, 5), F = R.int(2, 25); tot = N * 8760 * Y;
      return number(N + ' ' + kit + ' ran day and night for ' + Y + ' ' + plural(Y, 'year', 'years') + ', and ' + F + ' failed in that time. Find their MTBF, in hours. Give it to the nearest hour.', tot / F, { dp: 0, unit: 'hours', v: 'mtbf', g: { N: N, Y: Y, F: F } },
        [yr, 'Find the total running hours: ' + N + ' ' + TIMES + ' 8760 ' + TIMES + ' ' + Y + ' = ' + num(tot) + ' hours.', 'Use the rule MTBF = total running hours ' + DIV + ' failures: ' + num(tot) + ' ' + DIV + ' ' + F + ' = ' + whole(tot / F, 'hours')]);
    }
    var w = R.pick(['years', 'gap', 'spares']);
    if (w === 'years') return number('A data sheet gives a drive an MTBF of ' + num(m) + ' hours. Turn that into years of running day and night.' + dpNote(1), m / 8760, { dp: 1, unit: 'years', v: 'years', g: { m: m } },
      [yr, 'Divide: ' + num(m) + ' ' + DIV + ' 8760 = ' + num(m / 8760, 1) + ' years.', 'That is not how long one drive lasts. It is an average over many units, and parts still wear out with age.']);
    tot = N * 8760; f = tot / m;
    if (w === 'gap') return number('A site has ' + N + ' ' + kit + ', each with an MTBF of ' + num(m) + ' hours, running day and night. On average, how many days pass between one failure and the next across the site?' + dpNote(1), m / N / 24,
      { dp: 1, unit: 'days', v: 'gap', g: { N: N, m: m } },
      ['Together they run ' + N + ' hours for every hour that passes, so a failure comes every ' + num(m) + ' ' + DIV + ' ' + N + ' = ' + trim(m / N, 2) + ' hours.', 'Turn hours into days: ' + trim(m / N, 2) + ' ' + DIV + ' 24 = ' + num(m / N / 24, 1) + ' days.']);
    var Yr = R.int(2, 10), sp = f * Yr;
    return number('A site has ' + N + ' ' + kit + ', each with an MTBF of ' + num(m) + ' hours, running day and night. How many failures should you plan spares for over ' + Yr + ' years?' + dpNote(1), sp, { dp: 1, v: 'spares', g: { N: N, m: m, Y: Yr } },
      [yr, 'Find the total running hours in a year: ' + N + ' ' + TIMES + ' 8760 = ' + num(tot) + ' hours.', 'Divide by the MTBF: ' + num(tot) + ' ' + DIV + ' ' + num(m) + ' = ' + trim(f, 4) + ' failures a year.', 'Multiply by the years: ' + trim(f, 4) + ' ' + TIMES + ' ' + Yr + ' = ' + num(sp, 1) + ' failures.']);
  });

  // ---------- the menu ----------
  var GROUPS = [['fractions', 'Fractions'], ['negative-numbers', 'Negative numbers'], ['percentages', 'Percentages'], ['powers-and-roots', 'Powers and roots'],
    ['algebra', 'Algebra'], ['equations', 'Equations and graphs'], ['trigonometry', 'Trigonometry'], ['circuits', 'Circuits'], ['ac', 'AC and three-phase'],
    ['me-maths', 'ME180 maths'], ['me-mech', 'Mechanical principles'], ['me-elec', 'Electrical and electronic principles'], ['ee-dc', 'DC theory'],
    ['ee-net', 'DC networks'], ['ee-em', 'Electromagnetism'], ['ee-ac', 'AC fundamentals'], ['ee-1ph', 'Single-phase AC'], ['ee-thm', 'Circuit theorems'],
    ['ee-3ph', 'Three-phase'], ['ee-mat', 'Materials and cables'], ['ee-tx', 'Transformers'], ['ee-mach', 'Machines and drives'], ['ee-pe', 'Power electronics'],
    ['ee-dig', 'Digital systems'], ['ee-maths', 'Engineering maths'], ['ee-ctrl', 'Control and instrumentation'], ['ee-psys', 'Power systems'],
    ['ee-design', 'Design and capstone']];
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
  // Ready for ME180: one topic per ME180 lesson, in order, each its new skills and the ones already
  // here that drill the same methods. A skill sits in one lesson only, so the mix stays even.
  var ME180 = [
    ['m1', '1 Algebra', ['me-log-form', 'me-log-laws', 'pow-laws', 'pow-prefix', 'pow-sci', 'eq-rearr', 'alg-factor', 'eq-simul', 'eq-quad']],
    ['m2', '2 Trigonometry, circles and solids', ['me-arc', 'me-wheel', 'me-sine-rule', 'me-cos-rule', 'me-solids', 'trig-rad', 'trig-pyth', 'trig-side', 'trig-angle']],
    ['m3', '3 Statistics', ['me-mean-grp', 'me-median', 'me-skew']],
    ['m4', '4 Calculus', ['me-diff', 'me-diff-exp', 'me-int', 'me-defint', 'pow-x', 'fn-slope']],
    ['m5', '5 Forces, moments and stress', ['me-resolve', 'me-resultant', 'me-beam', 'me-stress', 'me-rivet']],
    ['m6', '6 Motion, energy and power', ['me-motion', 'me-fma', 'me-momentum', 'me-tractive', 'me-work', 'me-forge']],
    ['m7', '7 Liquids: thrust, floating and flow', ['me-pressure', 'me-thrust', 'me-buoyancy', 'me-flow']],
    ['m8', '8 Heat and gases', ['me-expand', 'me-heat', 'me-gaslaws', 'me-gas-eq', 'me-held']],
    ['m9', '9 DC networks, Kirchhoff and diodes', ['me-sp-net', 'me-int-r', 'me-two-src', 'el-ohm', 'el-series', 'el-parallel', 'el-power']],
    ['m10', '10 Capacitors and the charging curve', ['me-cap-comb', 'me-cap-mix', 'me-rc']],
    ['m11', '11 Magnetism, induction and machines', ['me-flux', 'me-perm', 'me-force', 'me-torque', 'me-emf', 'tx-ratio']],
    ['m12', '12 AC: sine waves, phasors and the power supply', ['me-sine-eq', 'me-rc-ac', 'me-phasor', 'trig-wave', 'ac-xc', 'ac-z', 'ac-rms']],
  ];
  function setGroups(list) { return list.map(function (g) { return { id: g[0], title: g[1], skills: g[2].map(function (id) { return pub(SKILL[id]); }) }; }); }
  // Electrical engineering: one topic per module of the new curriculum (Dan, 12 Dec), each the
  // skills its lessons' Practice tabs ask (a lesson's practiceSkills).
  var EE = [
    ['ee-m1', 'Module 1: DC theory', ['ee-charge', 'ee-volt', 'ee-prefix', 'pow-sci', 'ee-ohm', 'ee-cond', 'ee-power', 'ee-kwh', 'ee-eff']],
    ['ee-m2', 'Module 2: DC networks', ['el-series', 'el-parallel', 'ee-divider', 'me-sp-net', 'ee-kirchhoff', 'me-int-r', 'ee-fault']],
    ['ee-m3', 'Module 3: Electromagnetism', ['me-flux', 'ee-mmf', 'me-perm', 'me-force', 'ee-induced', 'ee-stored-coil', 'ee-stored', 'me-cap-comb', 'ee-tau']],
    ['ee-m4', 'Module 4: AC fundamentals', ['ee-coil', 'trig-wave', 'ee-freq', 'me-sine-eq', 'ac-rms', 'ee-factors', 'ee-phase']],
    ['ee-m5', 'Module 5: Single-phase AC', ['ee-civil', 'ac-xl', 'ac-xc', 'ac-z', 'me-rc-ac', 'ee-par-ac', 'ee-resonance', 'ac-pf', 'ee-pfc']],
    ['ee-m6', 'Module 6: Circuit theorems', ['ee-twoloop', 'ee-mesh', 'ee-nodal', 'ee-superpos', 'ee-thevenin', 'ee-ydelta', 'ee-jz', 'ee-damping']],
    ['ee-m7', 'Module 7: Three-phase', ['ee-3ph-gen', 'ac-3ph-line', 'ac-3ph-power', 'ee-neutral', 'ee-wattmeter']],
    ['ee-m8', 'Module 8: Materials and cables', ['ee-resistivity', 'ee-tempco', 'ee-dielectric', 'ee-hysteresis', 'ee-derate', 'ee-ageing']],
    ['ee-m9', 'Module 9: Transformers', ['ee-reluctance', 'ee-tx-emf', 'tx-ratio', 'ee-tx-reflect', 'ee-tx-eff', 'ee-vector', 'ee-ct']],
    ['ee-m10', 'Module 10: Machines and drives', ['ee-sync-speed', 'ee-slip', 'ee-starting', 'ee-vf', 'ee-dc-motor', 'ee-alternator']],
    ['ee-m11', 'Module 11: Power electronics', ['ee-zener', 'ee-switch-loss', 'ee-rectifier', 'ee-dcdc']],
    ['ee-m12', 'Module 12: Digital systems', ['ee-binary', 'ee-twos', 'ee-adder', 'ee-counter']],
    ['ee-m13', 'Module 13: Engineering maths', ['ee-polar', 'ee-cramer', 'ee-dvdt', 'ee-area', 'ee-first-order', 'ee-laplace', 'ee-thd']],
    ['ee-m14', 'Module 14: Control and instrumentation', ['ee-opamp', 'ee-4-20', 'ee-closed-loop', 'ee-zn']],
    ['ee-m15', 'Module 15: Power systems', ['ee-per-unit', 'ee-fault-level', 'ee-idmt', 'ee-grading']],
    ['ee-m16', 'Module 16: Design and capstone', ['ee-max-demand', 'ee-adiabatic', 'ee-mtbf']],
  ];
  var sets = [
    { id: 'all', title: 'All topics', groups: groups },
    { id: 'calculus', title: 'Ready for calculus', groups: setGroups(CALCULUS) },
    { id: 'me180', title: 'Ready for ME180', groups: setGroups(ME180) },
    { id: 'ee', title: 'Electrical engineering', groups: setGroups(EE) },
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
    // A binary or hex pattern: read as text in its base, spaces and a 0b or 0x in front allowed. Not a
    // pattern at all, or the right value short of the bits asked for, is said and not counted as a go.
    if (p.kind === 'code') {
      var t = String(text == null ? '' : text).replace(/[\s_]/g, '');
      if (!t) return { state: 'empty' };
      t = p.base === 2 ? t.replace(/^0b/i, '') : t.replace(/^0x/i, '').replace(/h$/i, '');
      if (!(p.base === 2 ? /^[01]+$/ : /^[0-9a-f]+$/i).test(t)) return { state: 'form', say: p.base === 2 ? 'Type it in binary, with 1s and 0s only, like 1011 0110.' : 'Type it in hex, with 0 to 9 and A to F only, like 3F.' };
      if (parseInt(t, p.base) !== p.value) return { state: 'wrong' };
      if (p.width && t.length !== p.width) return { state: 'form', say: 'That is the right value. Now write it as ' + p.width + ' bits, with 0s in front to fill.' };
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
    // A conversion (strict) is answered in the unit it asks for: its own figure typed back in the
    // question's unit would otherwise read as right.
    if (p.strict && p.unit) {
      var tail = /^[\s+\-−]*[\d.,\s]*\d\s*(.*)$/.exec(String(text || '').trim());
      var typedUnit = tail ? tail[1].replace(/\s+/g, '') : '';
      if (typedUnit && typedUnit.replace(/μ/g, 'µ').replace(/\u2126/g, OHM).replace(/^u/, 'µ').replace(/ohms?$/i, OHM) !== p.unit) return { state: 'unreadable', unit: true };
    }
    var g = U.cards.gradeTyped(text, { answer: p.key, loose: true });
    return g.state === 'unreadable' ? { state: 'unreadable', unit: !!g.unit } : g.prefix ? { state: 'wrong', prefix: true } : { state: g.state };
  }

  U.drill = { groups: groups, LEVELS: LEVELS, skill: function (id) { return SKILL[id] ? pub(SKILL[id]) : null; }, make: make, pick: pick, grade: grade, rng: rng, readFraction: readFraction, readExpr: readExpr, sets: sets };
})();
