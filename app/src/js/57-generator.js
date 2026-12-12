// The Problem generator's screen (Dan, 3 Dec), `#/generator`: tick the topics he wants and a
// level, tap Generate, and work one problem after another for as long as he likes. Each problem
// comes from one of the ticked skills at random (U.drill.pick; Dan, 4 Dec: "I can tick multiple
// categories, and then the generator will generate random examples based on the categories that
// have been chosen"). A topic's tick takes all its skills; its Skills button opens them, to tick
// only some. The problems are made by 56-drill.js (code, never Claude), so each one is there the
// moment he taps. Three sets of topics (U.drill.sets), switched at the top of the menu: All topics,
// Ready for calculus (Dan, 4 Dec: "build it with five topics") and Ready for ME180 (a topic per ME180
// lesson), each with its own ticks. A link opens on a set, #/generator?set=me180 (the ME180 course
// page links there); without one the set he used last comes back.
//
// What he sees while working is only the problem, the calculator button where the skill wants
// one, the answer box, and the skill's formula or rule behind one tap. A wrong answer gets one
// more go, then the answer and the working. A right one offers the working and puts "Next
// problem" under his thumb. Nothing here goes to spaced review and nothing is saved to the db:
// the count of right answers is for this sitting only. This device remembers the set, each set's
// ticks and the level (localStorage 'mu.drill' {set, sets: {all: [id], calculus: [id], me180: [id]}, level},
// always inside try; release 48's {skills} and release 47's {skill} read as All topics' ticks).
// An algebra answer (kind 'expr') is typed with x, ² and brackets on keys under the box.
//
//   U.generator.href(skills?, level?, set?) -> '#/generator[?set=&skills=a+b&level=]'   skills: an
//       id or a list of ids, joined by + (a query value passes U.validId, which has no comma); a
//       link that names skills goes straight to a problem
//   U.generator.draw(el, text) -> el    a problem's text: {{top|bottom}} and digits/digits as a
//       stacked fraction, ^{…} as a power, the rest through U.inline (so X_L is a subscript)
(function () {
  'use strict';
  var KEY = 'mu.drill';
  var HOW = / ((?:Give your answer|Give it|Give an ordinary number)[^.]*\.)$/;
  function fine() { return !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches); }
  var MINUS = '−';
  var LEDE = {
    all: 'Tick one topic or several. Each tap makes a new problem from one of them, picked at random.',
    calculus: 'The five topics calculus is built on. Tick one or several. Each tap makes a new problem from one of them, picked at random.',
    me180: 'A topic for each ME180 lesson, with the methods it uses. Tick one or several. Each tap makes a new problem from one of them, picked at random.',
    ee: 'A topic for each module of the electrical curriculum, with the skills its lessons practise. Tick one or several. Each tap makes a new problem from one of them, picked at random.',
  };

  function href(skills, level, set) {
    var q = [], list = Array.isArray(skills) ? skills : skills ? [skills] : [];
    if (set) q.push('set=' + encodeURIComponent(set));
    if (list.length) q.push('skills=' + list.map(encodeURIComponent).join('+'));
    if (level) q.push('level=' + encodeURIComponent(level));
    return '#/generator' + (q.length ? '?' + q.join('&') : '');
  }
  function recall() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
  }
  function remember(o) {
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* kept for this visit only */ }
  }
  // Skill ids that exist, from a list, one id, or "a+b" in a link.
  function known(v) {
    var list = Array.isArray(v) ? v : typeof v === 'string' ? v.split('+') : [];
    return list.filter(function (id) { return !!U.drill.skill(id); });
  }

  // A fraction set as one number over another. Read aloud as "3/4".
  function stacked(top, bottom) {
    return U.h('span', { class: 'dr-frac' }, U.h('span', { class: 'dr-frac-t' }, top), U.h('span', { class: 'visually-hidden' }, '/'), U.h('span', { class: 'dr-frac-b' }, bottom));
  }
  // {{top|bottom}} (each may hold a power), ^{…}, (top)/bottom and digits/digits.
  var MARK = /\{\{((?:[^{}|]|\{[^{}]*\})+)\|((?:[^{}|]|\{[^{}]*\})+)\}\}|\^\{([^}]{1,12})\}|\(([^()]{1,24})\)\/(\d{1,4})|(\d{1,4}|x)\/(\d{1,4}|x)/;
  function draw(el, text) {
    text = String(text == null ? '' : text);
    var re = new RegExp(MARK.source, 'g'), last = 0, m;   // its own: a stacked part draws itself
    while ((m = re.exec(text))) {
      if (m.index > last) U.inline(el, text.slice(last, m.index));
      if (m[1] != null) el.appendChild(stacked(draw(U.h('span'), m[1]), draw(U.h('span'), m[2])));
      else if (m[3] != null) el.appendChild(U.h('sup', null, m[3]));
      else if (m[4] != null) el.appendChild(stacked(m[4], m[5]));
      else el.appendChild(stacked(m[6], m[7]));
      last = m.index + m[0].length;
    }
    if (last < text.length) U.inline(el, text.slice(last));
    return el;
  }

  function screen(params, ctx) {
    var D = U.drill, was = recall();
    var q = ctx.query || {};
    function setOf(id) { return D.sets.filter(function (x) { return x.id === id; })[0] || null; }
    function idsOf(set) { var out = []; set.groups.forEach(function (g) { g.skills.forEach(function (s) { out.push(s.id); }); }); return out; }
    var linked = known(q.skills).concat(known(q.skill));
    var setId = setOf(q.set) ? q.set : linked.length ? 'all' : setOf(was.set) ? was.set : 'all';
    // Each set's ticks: a link's, else what he chose last, else All topics' first topic whole and
    // every other set whole.
    var saved = was.sets && typeof was.sets === 'object' ? was.sets : {};
    var all = known(saved.all).length ? known(saved.all) : known(was.skills).length ? known(was.skills) : known(was.skill);
    var ticks = {};
    D.sets.forEach(function (set) {
      ticks[set.id] = set.id === 'all' ? (all.length ? all : set.groups[0].skills.map(function (s) { return s.id; }))
        : Array.isArray(saved[set.id]) ? known(saved[set.id]) : idsOf(set);
    });
    if (linked.length) ticks[setId] = linked.filter(function (id) { return idsOf(setOf(setId)).indexOf(id) >= 0; });
    var on = {};
    D.sets.forEach(function (set) { on[set.id] = {}; (ticks[set.id] || []).forEach(function (id) { on[set.id][id] = true; }); });
    // The ticked skills of a set (the open one by default), in the menu's order.
    function ticked(id) {
      var o = on[id || setId];
      return idsOf(setOf(id || setId)).filter(function (sid) { return o[sid]; });
    }
    function keep() {
      var each = {};
      D.sets.forEach(function (set) { each[set.id] = ticked(set.id); });
      remember({ set: setId, sets: each, level: level });
    }
    var skillId = null;   // the skill of the problem on screen
    var level = Math.min(3, Math.max(1, Math.round(Number(q.level || was.level)) || 1));
    var tally = { done: 0, right: 0 }, recent = [];

    var root = U.h('div', { class: 'lsn rd dr' });
    ctx.view.appendChild(root);
    var calc = U.calcSheet ? U.calcSheet.button('rd-calc') : U.h('span');
    root.appendChild(U.h('div', { class: 'lsn-bar rd-bar' },
      U.h('a', { class: 'icon-btn lsn-close lsn-back', href: '#/', 'aria-label': 'Back to your library' }, U.icon('back')),
      U.h('span', { class: 'rd-bar-label' }, 'Problem generator'), calc));
    var body = U.h('div', { class: 'rd-body dr-body' });
    root.appendChild(body);

    function showCalc(on) {
      calc.hidden = !on;
      if (!on && U.calcSheet && U.calcSheet.isOpen()) U.calcSheet.close();
    }
    function countLine() {
      if (!tally.done) return null;
      return U.h('p', { class: 'dr-count muted small' }, tally.right + ' of ' + tally.done + ' right this sitting');
    }

    // ---------- choosing ----------
    function menu() {
      U.setTitle('Problem generator');
      showCalc(false);
      U.clear(body);
      var set = setOf(setId), o = on[setId], total = idsOf(set).length;
      var rows = set.groups.map(topic);
      var all = U.h('button', { class: 'linkish dr-all', type: 'button', on: { click: function () {
        var every = ticked().length === total;
        idsOf(set).forEach(function (id) { if (every) delete o[id]; else o[id] = true; });
        sync();
      } } });
      var warn = U.h('p', { class: 'dr-warn small', role: 'status' });
      function sync() {
        rows.forEach(function (r) { r.sync(); });
        var n = ticked().length;
        all.textContent = n === total ? 'Clear all' : 'Tick all';
        if (n) warn.textContent = '';
      }
      // Which set of topics: its own ticks come with it.
      var sets = U.h('div', { class: 'dr-sets', role: 'group', 'aria-label': 'Which topics' }, D.sets.map(function (x) {
        return U.h('button', { class: 'chip', type: 'button', 'data-set': x.id, 'aria-pressed': String(x.id === setId), on: { click: function () {
          if (x.id === setId) return;
          setId = x.id; keep(); menu();
          var b = body.querySelector('[data-set="' + x.id + '"]');
          try { if (b) b.focus({ preventScroll: true }); } catch (e) { /* not focusable */ }
        } } }, x.title);
      }));
      var chips = U.h('div', { class: 'dr-levels', role: 'group', 'aria-labelledby': 'dr-level-l' }, D.LEVELS.map(function (name, i) {
        var b = U.h('button', { class: 'chip', type: 'button', 'aria-pressed': String(level === i + 1), on: { click: function () {
          level = i + 1;
          chips.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        } } }, name);
        return b;
      }));
      var go = U.h('button', { class: 'btn lsn-main dr-go', type: 'button', on: { click: function () {
        var ids = ticked();
        if (!ids.length) { warn.textContent = 'Tick at least one topic.'; return; }
        keep(); recent = []; skillId = null; problem();
      } } }, 'Generate');
      body.appendChild(U.h('header', { class: 'lsn-head rd-head' },
        U.h('h1', { class: 'lsn-title', tabindex: '-1' }, 'Problem generator'),
        U.h('p', { class: 'lsn-one' }, LEDE[setId] || LEDE.all)));
      body.appendChild(U.h('section', { class: 'dr-menu' }, sets,
        U.h('div', { class: 'dr-topics-head' }, U.h('p', { class: 'qc-label', id: 'dr-topics-l' }, 'Topics'), all),
        U.h('div', { class: 'dr-topics', role: 'group', 'aria-labelledby': 'dr-topics-l' }, rows.map(function (r) { return r.el; })),
        U.h('p', { class: 'qc-label', id: 'dr-level-l' }, 'Level'), chips, warn, go, countLine()));
      sync();

      // One topic: its tick takes every skill in it; Skills opens them to tick only some. A topic
      // with only some ticked opens with its skills showing, so what is ticked is never hidden.
      function topic(g) {
        var listId = 'dr-sk-' + g.id;
        var box = U.h('input', { class: 'dr-box', type: 'checkbox', 'data-group': g.id, on: { change: function () {
          g.skills.forEach(function (s) { if (box.checked) o[s.id] = true; else delete o[s.id]; });
          sync();
        } } });
        var count = U.h('span', { class: 'dr-n muted small' });
        var skills = g.skills.map(function (s) {
          var b = U.h('input', { class: 'dr-box', type: 'checkbox', 'data-skill': s.id, on: { change: function () {
            if (b.checked) o[s.id] = true; else delete o[s.id];
            sync();
          } } });
          return { id: s.id, box: b, el: U.h('label', { class: 'dr-skill' }, b, U.h('span', null, s.name)) };
        });
        var list = U.h('div', { class: 'dr-skills', id: listId, role: 'group', 'aria-label': g.title + ' skills' }, skills.map(function (x) { return x.el; }));
        var n0 = g.skills.filter(function (s) { return o[s.id]; }).length;
        list.hidden = !(n0 && n0 < g.skills.length);
        var tog = U.h('button', { class: 'dr-tog', type: 'button', 'aria-controls': listId, 'aria-expanded': String(!list.hidden), 'aria-label': 'Skills in ' + g.title, on: { click: function () {
          list.hidden = !list.hidden;
          tog.setAttribute('aria-expanded', String(!list.hidden));
        } } }, 'Skills');
        var el = U.h('div', { class: 'dr-topic', 'data-group': g.id },
          U.h('div', { class: 'dr-row' }, U.h('label', { class: 'dr-tl' }, box, U.h('span', { class: 'dr-tt' }, g.title), count), tog), list);
        return { el: el, sync: function () {
          var n = 0;
          skills.forEach(function (x) { x.box.checked = !!o[x.id]; if (o[x.id]) n++; });
          var len = g.skills.length;
          box.checked = n === len;
          box.indeterminate = n > 0 && n < len;
          count.textContent = n === len ? 'All ' + len + ' skills' : n ? n + ' of ' + len + ' skills' : len + ' skills';
          el.classList.toggle('is-on', n > 0);
        } };
      }
    }

    // ---------- one problem ----------
    function fresh() {
      skillId = D.pick(ticked(), skillId, null, setId);
      var p = null;
      for (var i = 0; i < 12; i++) { p = D.make(skillId, level); if (recent.indexOf(p.q) < 0) break; }
      recent.push(p.q);
      if (recent.length > 6) recent.shift();
      return p;
    }
    // The topic a skill sits in within the open set, for the answer log (58-answers.js).
    function groupOf(id) {
      var set = (D.sets || []).filter(function (x) { return x.id === setId; })[0];
      var g = set ? set.groups.filter(function (x) { return x.skills.some(function (k) { return k.id === id; }); })[0] : null;
      return g ? g.id : null;
    }
    function problem() {
      var p = fresh(), s = D.skill(skillId), tries = 0, locked = false;
      var log = U.answers ? U.answers.begin({ src: 'gen', set: setId, grp: groupOf(skillId), skill: skillId, lv: level, q: p.q }) : null;
      U.setTitle(s.name + ' · Problem generator');
      showCalc(s.calc);
      U.clear(body);

      var msg = U.h('p', { class: 'qc-typed-msg dr-msg small', id: U.id('drmsg'), role: 'status' });
      var algebra = p.kind === 'expr', withH = algebra && p.vars.indexOf('h') >= 0;
      var input = U.h('input', { class: 'input qc-typed-input dr-input', type: 'text', inputmode: p.kind === 'fraction' || algebra ? 'text' : 'decimal', enterkeyhint: 'done', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: algebra ? '60' : '40',
        'aria-label': 'Your answer' + (p.unit ? ', in ' + p.unit : p.kind === 'fraction' ? ', as a fraction' : algebra ? ', as algebra in ' + (withH ? 'x and h' : 'x') : ''), 'aria-describedby': msg.id });
      var check = U.h('button', { class: 'btn lsn-main dr-check', type: 'button', disabled: 'disabled', on: { click: submit } }, 'Check');
      input.addEventListener('input', function () { check.disabled = !input.value.trim(); if (!locked) { msg.textContent = ''; box.classList.remove('is-retry'); } });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      // Keys the phone's number pad leaves out: typed in at the caret, the box keeps the focus.
      var keys = (p.keys || s.keys).concat(p.kind === 'fraction' ? [' '] : []);
      var NAME = { '−': 'Minus', '/': 'Fraction bar', ' ': 'Space', '²': 'Squared', '³': 'Cubed', '(': 'Open bracket', ')': 'Close bracket' };
      var pad = keys.length ? U.h('div', { class: 'dr-keys' }, keys.map(function (k) {
        return U.h('button', { class: 'dr-key', type: 'button', 'aria-label': NAME[k] || k, on: { click: function () { type(k === MINUS ? '-' : k); } } }, k === ' ' ? 'space' : k);
      })) : null;
      var box = U.h('div', { class: 'qc-typed dr-answer' },
        U.h('div', { class: 'qc-typed-row' }, input, p.unit ? U.h('span', { class: 'qc-typed-unit', 'aria-hidden': 'true' }, p.unit) : null), pad, msg);
      var after = U.h('div', { class: 'dr-after' });
      var hint = s.hint ? U.h('details', { class: 'dr-hint' }, U.h('summary', null, 'Show the ' + s.hint.label.toLowerCase()), draw(U.h('p', { class: 'dr-hint-text' }), s.hint.text)) : null;

      // How to give the answer ("to 2 decimal places", "in its lowest terms") sits under the
      // problem in a quieter line, so the sum itself stands alone.
      var how = HOW.exec(p.q), ask = how ? p.q.slice(0, how.index) : p.q;
      body.appendChild(U.h('section', { class: 'dr-problem' },
        U.h('div', { class: 'dr-top' },
          U.h('p', { class: 'eyebrow dr-eb' }, U.h('span', null, s.name), U.h('span', { class: 'dr-eb-level' }, D.LEVELS[level - 1])),
          U.h('button', { class: 'linkish dr-change', type: 'button', on: { click: menu } }, 'Change')),
        draw(U.h('h1', { class: 'dr-q', tabindex: '-1' }), ask),
        how ? U.h('p', { class: 'dr-how muted' }, how[1]) : null,
        box, U.h('div', { class: 'dr-foot' }, check), hint, after, countLine()));
      // Ready to type at once with a keyboard, and on a phone for the sums done in the head. A
      // skill worked on paper or the calculator leaves the phone's keyboard down until he taps.
      if (fine() || !s.calc) try { input.focus({ preventScroll: true }); } catch (e) { /* not focusable yet */ }
      if (U.calcSheet && U.calcSheet.refresh) U.calcSheet.refresh();

      function type(ch) {
        if (input.readOnly) return;
        var a = input.selectionStart == null ? input.value.length : input.selectionStart, b = input.selectionEnd == null ? a : input.selectionEnd;
        input.value = input.value.slice(0, a) + ch + input.value.slice(b);
        try { input.focus({ preventScroll: true }); input.setSelectionRange(a + ch.length, a + ch.length); } catch (e) { /* not focusable */ }
        check.disabled = !input.value.trim();
        msg.textContent = '';
      }
      function say(text) { msg.textContent = text; try { input.select(); } catch (e) { /* not focusable */ } }
      function submit() {
        if (locked) return;
        var r = D.grade(input.value, p);
        if (r.state === 'empty') { msg.textContent = 'Type your answer first.'; return; }
        if (r.state === 'decimal') { if (log) log.near('decimal'); say('Give it as a fraction, like 3/4.'); return; }
        if (r.state === 'unreadable') {
          say(algebra ? (withH ? 'Type it with x, h, numbers, brackets and powers, like 2xh + h².' : 'Type it with x, numbers, brackets and powers, like 2x² ' + MINUS + ' 3x.')
            : p.kind === 'fraction' ? 'Type a fraction like 3/4, or a mixed number like 1 3/4.'
            : r.unit ? (p.unit ? 'Type the number in ' + p.unit + '.' : 'Type just the number.') : 'Type a number, like ' + (p.value < 0 ? MINUS : '') + '12.5.');
          return;
        }
        // Right in value but not finished, or right in another prefix: said, and not counted as a go.
        if (r.state === 'lowest') { if (log) log.near('lowest'); say('That is the right amount. Now give it in its lowest terms.'); return; }
        if (r.state === 'form') { if (log) log.near('form'); say(r.say); return; }
        if (r.prefix) { if (log) log.near('prefix'); say('Check the prefix: this answer is in ' + p.unit + '.'); return; }
        tries++;
        if (r.state === 'wrong' && tries < 2) {
          if (log) log.go(false);
          box.classList.add('is-retry');
          say('Not quite. Check your working and have one more go.');
          return;
        }
        finish(r.state === 'right');
      }
      function working(open) {
        var list = U.h('ol', { class: 'dr-steps' }, p.steps.map(function (line) { return draw(U.h('li', null), line); }));
        if (open) return U.h('div', { class: 'dr-work' }, U.h('p', { class: 'qc-label' }, 'The working'), list);
        return U.h('details', { class: 'dr-work dr-hint' }, U.h('summary', null, 'Show the working'), list);
      }
      function finish(correct) {
        locked = true;
        if (log) log.go(correct, { final: true });
        box.classList.remove('is-retry');
        box.classList.add(correct ? 'is-right' : 'is-wrong');
        input.readOnly = true;
        check.hidden = true;
        msg.textContent = '';
        tally.done++;
        if (correct) tally.right++;
        var next = U.h('button', { class: 'btn lsn-main dr-next', type: 'button', on: { click: problem } }, 'Next problem');
        var verdict = correct
          ? U.h('p', { class: 'dr-verdict is-right' }, U.icon('tick'), U.h('span', null, tries > 1 ? 'Right on the second go.' : 'Right.'))
          : U.h('p', { class: 'dr-verdict is-wrong' }, U.h('span', null, 'The answer is ', draw(U.h('strong', null), p.answer), '.'));
        after.appendChild(verdict);
        after.appendChild(working(!correct));
        after.appendChild(U.h('div', { class: 'dr-foot' }, next));
        var old = body.querySelector('.dr-count');
        var line = countLine();
        if (old) old.parentNode.replaceChild(line, old); else body.querySelector('.dr-problem').appendChild(line);
        if (hint && !correct) hint.hidden = true;   // the working says it now
        try { next.focus({ preventScroll: true }); } catch (e) { /* not focusable */ }
        next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }

    // A link that names skills goes straight to a problem.
    if (linked.length && ticked().length) problem(); else menu();
  }

  U.generator = { href: href, draw: draw };
  U.routes.add('#/generator', screen, { focus: true, title: 'Problem generator', screen: 'lesson' });
})();
