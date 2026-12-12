// The laptop lesson (Dan, 8 Dec: "I wont use my mobile for proper deep learning it will always be
// a laptop or a larger screen"). A ready-made steps lesson (50-lesson.js) opens in three columns
// when the laptop layout has the width (85-laptop.css, 1100 px and up):
//   left    the course's lessons, this one open on its screens (its guide's page names, when they
//           match the frame's screen count), where he is, and a way back to any screen he has seen;
//   middle  the lesson as it is (the kit lays its words and picture side by side, kit.js);
//   right   the lesson's own explanation and Put it into practice, and the course's formula sheet
//           when it has one, to read beside the frame; Ask Claude at its foot.
// Under 1400 px the outline folds to a rail of lesson numbers that opens over the lesson. On a
// phone, or in a narrower window, none of it shows and the lesson is unchanged.
//
//   U.lessonWide.attach({root, tid, iid, topic, lesson, progress, mount, fn, ask}) -> {change(c), mount(m), destroy()}
//     root      the lesson's .lsn element: the outline goes first in it, the panel last (.lsn.lw)
//     mount     the frame (U.sandbox.mount): get(), set('step', n), inputs(), ready
//     change(c) the frame's change message ({params}): params.step is the screen he is on
//     fn        footnote options for U.rich (the lesson's sources)
//     ask       opens Ask Claude on this lesson (50-lesson.js openTutor)
(function () {
  'use strict';
  var U = window.U;
  function str(x) { return typeof x === 'string' ? x.trim() : ''; }
  function arr(x) { return Array.isArray(x) ? x : []; }
  function enc(x) { return encodeURIComponent(x); }
  var TAB_KEY = 'mu-lw-tab';
  if (U.icons && !U.icons.menu) U.icons.menu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function attach(o) {
    var root = o.root, tid = o.tid, iid = o.iid, topic = o.topic || {}, lesson = o.lesson || {};
    var V = U.views || {};
    var ideas = arr(topic.ideas);
    var pi = (o.progress && o.progress.ideas) || {};
    var st = { m: o.mount || null, cur: 0, far: 0, max: -1, names: null, dead: false, finished: !!(pi[iid] && pi[iid].stage === 'done') };

    // ---------- the outline ----------
    var screens = U.h('ol', { class: 'lw-screens', 'aria-label': 'Screens in this lesson', hidden: true });
    var courseTitle = V.asTitle ? V.asTitle(topic.title || topic.query || 'The course') : (topic.title || 'The course');
    var toggle = U.h('button', { class: 'lw-toggle', type: 'button', 'aria-expanded': 'false', 'aria-label': 'Show the lessons and screens',
      on: { click: function () { setOpen(!out.classList.contains('is-open')); } } }, U.icon('menu'));
    var out = U.h('nav', { class: 'lw-out', 'aria-label': courseTitle },
      U.h('div', { class: 'lw-out-top' },
        U.h('a', { class: 'lw-back', href: '#/t/' + enc(tid), 'aria-label': 'Back to ' + courseTitle }, U.icon('back'), U.h('span', { class: 'lw-back-t' }, courseTitle)),
        toggle),
      U.h('ol', { class: 'lw-lessons' }, ideas.map(function (idea, k) {
        var here = idea.id === iid, done = !!(pi[idea.id] && pi[idea.id].stage === 'done');
        var href = V.lessonHref ? V.lessonHref(tid, idea.id, o.progress) : '#/t/' + enc(tid) + '/' + enc(idea.id);
        var inner = [U.h('span', { class: 'lw-n', 'aria-hidden': 'true' }, done && !here ? U.icon('tick') : String(k + 1)),
          U.h('span', { class: 'lw-lt' }, str(idea.title) || 'Lesson ' + (k + 1)),
          done ? U.h('span', { class: 'visually-hidden' }, ' (finished)') : null];
        var row = here ? U.h('span', { class: 'lw-lesson is-here', 'aria-current': 'page' }, inner)
          : U.h('a', { class: 'lw-lesson' + (done ? ' is-done' : ''), href: href }, inner);
        return U.h('li', null, row, here ? screens : null);
      })));
    function setOpen(on) {
      out.classList.toggle('is-open', !!on);
      toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
    // A click on the lesson while the rail's outline is open over it closes the outline.
    function outside(e) { if (out.classList.contains('is-open') && !out.contains(e.target)) setOpen(false); }
    document.addEventListener('pointerdown', outside, true);

    function paintScreens() {
      var n = st.max + 1;
      if (n <= 0) { screens.hidden = true; return; }
      screens.hidden = false;
      var names = st.names && st.names.length === n ? st.names : null;
      var far = st.finished ? n - 1 : st.far;
      var had = screens.contains(document.activeElement);
      U.clear(screens);
      for (var i = 0; i < n; i++) {
        var here = i === st.cur, seen = i <= far;
        var name = names ? names[i].name : 'Screen ' + (i + 1);
        screens.appendChild(U.h('li', null, U.h('button', {
          class: 'lw-s' + (here ? ' is-here' : seen ? ' is-seen' : ''), type: 'button', disabled: !seen || here ? true : null,
          'aria-current': here ? 'step' : null, dataset: { n: String(i) },
          on: { click: (function (k) { return function () { go(k); }; })(i) } },
          U.h('span', { class: 'lw-sk', 'aria-hidden': 'true' }, seen && !here && i < Math.max(st.cur, far) ? U.icon('tick') : String(i + 1)),
          U.h('span', { class: 'lw-st' }, name),
          names && names[i].q ? U.h('span', { class: 'lw-q', title: 'A question' }, 'Q') : null)));
      }
      if (had) { var cur = screens.querySelector('.is-here'); if (cur) try { cur.focus({ preventScroll: true }); } catch (e) { /* fine */ } }
      var hereEl = screens.querySelector('.is-here');
      if (hereEl && hereEl.scrollIntoView && out.scrollHeight > out.clientHeight) {
        var r = hereEl.getBoundingClientRect(), b = out.getBoundingClientRect();
        if (r.top < b.top + 40 || r.bottom > b.bottom - 40) try { hereEl.scrollIntoView({ block: 'center' }); } catch (e) { /* fine */ }
      }
    }
    function setCur(s) {
      s = Math.floor(Number(s));
      if (!(s >= 0)) return;
      st.cur = s;
      st.far = Math.max(st.far, s);
      paintScreens();
      showSection();
    }
    // A lesson built in the laptop format names the explanation part each screen teaches (its
    // guide page's `section`): that part is marked in the panel and brought into view.
    function sectionNow() { var n = st.names && st.names[st.cur]; return n && n.section ? n.section : 0; }
    function showSection() {
      var n = sectionNow(), first = null;
      Array.prototype.forEach.call(body.querySelectorAll('[data-part]'), function (el) {
        var on = n > 0 && Number(el.getAttribute('data-part')) === n;
        el.classList.toggle('is-now', on);
        if (on && !first) first = el;
      });
      if (first) {
        var r = first.getBoundingClientRect(), b = body.getBoundingClientRect();
        if (r.top < b.top || r.top > b.bottom - 60) body.scrollTop += r.top - b.top - 12;
      }
    }
    function go(n) {
      if (!st.m || typeof st.m.set !== 'function') return;
      setOpen(false);
      Promise.resolve(st.m.set('step', n)).then(function (r) {
        if (!st.dead && r && r.params) setCur(r.params.step);
      }, function () { /* the frame said no: nothing moves */ });
    }
    // The screens: how many from the frame's step control, their names from the guide when its
    // pages (and the Keep this card) are the same number.
    function readFrame() {
      var m = st.m;
      if (!m) return;
      Promise.resolve(m.ready).then(function () {
        return Promise.all([typeof m.inputs === 'function' ? m.inputs() : null, typeof m.get === 'function' ? m.get() : null]);
      }).then(function (r) {
        if (st.dead || m !== st.m) return;
        var step = r[0] && arr(r[0].inputs).filter(function (x) { return x && x.id === 'step'; })[0];
        if (!step || !(Number(step.max) >= 1)) return;
        st.max = Math.floor(Number(step.max));
        if (!st.names && arr(step.steps).length === st.max + 1) st.names = step.steps.map(function (t) { return { name: str(t) || '', q: false }; });
        setCur(r[1] && r[1].params ? r[1].params.step : 0);
      }).catch(function () { /* no outline of screens; the lessons still show */ });
    }
    if (U.readThrough && typeof U.readThrough.guide === 'function') {
      Promise.resolve(U.readThrough.guide(tid, iid)).then(function (g) {
        if (st.dead || !g) return;
        var p = U.readThrough.parts(g);
        var names = arr(p.pages).map(function (pg, k) { return { name: str(pg.name) || str(pg.title) || 'Screen ' + (k + 1), q: pg.kind === 'example', section: Number(pg.section) > 0 ? Number(pg.section) : 0 }; });
        if (p.summary) names.push({ name: 'Keep this', q: false });
        if (names.length) { st.names = names; paintScreens(); }
      }, function () { /* names stay "Screen n" */ });
    }

    // ---------- the panel ----------
    var explain = str(lesson.explain && lesson.explain.text), practice = str(lesson.practice && lesson.practice.text);
    var tabs = U.h('div', { class: 'lw-tabs', role: 'tablist', 'aria-label': 'Beside the lesson' });
    var body = U.h('div', { class: 'lw-pbody', role: 'tabpanel', tabindex: '0' });
    var askBtn = typeof o.ask === 'function' && !U.offline ? U.h('button', { class: 'lw-ask', type: 'button', on: { click: function () { o.ask(); } } },
      U.icon('chat'), U.h('span', null, 'Ask Claude', U.h('span', { class: 'lw-ask-more' }, ' about this screen'))) : null;
    var panel = U.h('aside', { class: 'lw-panel', 'aria-label': 'Beside the lesson' }, tabs, body, askBtn);
    var list = [];
    function addTab(key, label, draw) {
      var b = U.h('button', { class: 'lw-tab', type: 'button', role: 'tab', 'aria-selected': 'false', dataset: { key: key }, on: { click: function () { pick(key, true); } } }, label);
      list.push({ key: key, btn: b, draw: draw });
      tabs.appendChild(b);
    }
    function pick(key, keep) {
      var t = list.filter(function (x) { return x.key === key; })[0] || list[0];
      if (!t) return;
      list.forEach(function (x) { x.btn.setAttribute('aria-selected', x === t ? 'true' : 'false'); x.btn.tabIndex = x === t ? 0 : -1; });
      U.clear(body).appendChild(t.draw());
      body.scrollTop = 0;
      showSection();
      if (keep) try { localStorage.setItem(TAB_KEY, t.key); } catch (e) { /* fine */ }
    }
    tabs.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = list.map(function (x) { return x.btn; }).indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var n = list[(i + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length];
      pick(n.key, true); n.btn.focus();
    });
    // The lesson's own text, a line to a paragraph (its numbered parts and worked steps are written
    // a line each), a line that is all bold read as the part's heading.
    function reading(text, label) {
      var box = U.h('div', { class: 'lw-read reading', 'aria-label': label }, U.rich(text.replace(/\n(?!\s*[-•]\s)/g, '\n\n'), o.fn || {}));
      Array.prototype.forEach.call(box.querySelectorAll('p'), function (p) {
        var b = p.firstElementChild;
        if (b && b.tagName === 'STRONG' && p.childElementCount === 1 && b.textContent.trim() === p.textContent.trim()) p.classList.add('lw-h');
      });
      // Each block under a numbered heading ("2. How fast the field turns") belongs to that part.
      var part = 0;
      Array.prototype.forEach.call(box.children, function (el) {
        var m = el.classList.contains('lw-h') ? /^\s*(\d{1,2})[.)]/.exec(el.textContent) : null;
        if (m) part = Number(m[1]);
        if (part) el.setAttribute('data-part', String(part));
      });
      return box;
    }
    // Practice problems (the electrical curriculum, Dan 12 Dec: "parameterised calculation drills ...
    // a New Numbers button ... accepting e.g. 0.5 A or 500 mA ... a collapsible step-by-step worked
    // solution"): the lesson's practiceSkills, made by the problem generator (56-drill.js, code, never
    // Claude), one at a time above the lesson's own tips. A wrong answer gets one more go, then the
    // answer and the working; a right one keeps the working folded. Each answer goes to his answer log.
    var D = U.drill;
    var drillIds = D ? arr(lesson.practiceSkills).filter(function (id) { return typeof id === 'string' && !!D.skill(id); }) : [];
    var LEVEL_KEY = 'mu-lw-level', drillEl = null;
    function drawText(el, text) { return U.generator && U.generator.draw ? U.generator.draw(el, text) : (el.textContent = text, el); }
    function drills() {
      var level = 2, last = null;
      try { var lv = Number(localStorage.getItem(LEVEL_KEY)); if (lv >= 1 && lv <= 3) level = lv; } catch (e) { /* fine */ }
      var slot = U.h('div', { class: 'lw-drill-slot' });
      var levels = U.h('div', { class: 'lw-drill-levels', role: 'group', 'aria-label': 'How hard' }, D.LEVELS.map(function (name, k) {
        return U.h('button', { class: 'lw-lv', type: 'button', 'aria-pressed': k + 1 === level ? 'true' : 'false', on: { click: function () {
          level = k + 1;
          try { localStorage.setItem(LEVEL_KEY, String(level)); } catch (e) { /* fine */ }
          Array.prototype.forEach.call(levels.children, function (b, j) { b.setAttribute('aria-pressed', j === k ? 'true' : 'false'); });
          problem();
        } } }, name);
      }));
      var box = U.h('section', { class: 'lw-drill', 'aria-label': 'Practice problems' },
        U.h('div', { class: 'lw-drill-top' }, U.h('p', { class: 'lw-drill-eb' }, 'New numbers every time'), levels), slot);
      function problem() {
        var id = D.pick(drillIds, last, null, null) || drillIds[0];
        last = id;
        var p = D.make(id, level), s = D.skill(id), tries = 0, locked = false;
        var log = U.answers ? U.answers.begin({ src: 'gen', set: topic.drillSet || null, skill: id, lv: level, q: p.q, tid: tid, iid: iid }) : null;
        var msg = U.h('p', { class: 'qc-typed-msg small', role: 'status' });
        var input = U.h('input', { class: 'input qc-typed-input', type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: '40',
          'aria-label': 'Your answer' + (p.unit ? ', in ' + p.unit : '') });
        var check = U.h('button', { class: 'btn lsn-main', type: 'button', disabled: 'disabled', on: { click: submit } }, 'Check');
        var fresh = U.h('button', { class: 'btn secondary lw-drill-new', type: 'button', on: { click: problem } }, 'New numbers');
        input.addEventListener('input', function () { check.disabled = !input.value.trim(); if (!locked) msg.textContent = ''; });
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
        var answer = U.h('div', { class: 'qc-typed' }, U.h('div', { class: 'qc-typed-row' }, input, p.unit ? U.h('span', { class: 'qc-typed-unit', 'aria-hidden': 'true' }, p.unit) : null), msg);
        var after = U.h('div', { class: 'lw-drill-after' });
        U.clear(slot).appendChild(U.h('div', { class: 'lw-drill-q' },
          U.h('p', { class: 'lw-drill-skill' }, s.name),
          drawText(U.h('p', { class: 'lw-drill-text' }), p.q),
          answer, U.h('div', { class: 'lw-drill-acts' }, check, fresh), after));
        function working(open) {
          var list = U.h('ol', { class: 'dr-steps' }, p.steps.map(function (line) { return drawText(U.h('li', null), line); }));
          return open ? U.h('div', { class: 'lw-drill-work' }, U.h('p', { class: 'qc-label' }, 'The working'), list)
            : U.h('details', { class: 'lw-drill-work' }, U.h('summary', null, 'Show the working'), list);
        }
        function submit() {
          if (locked) return;
          var r = D.grade(input.value, p);
          if (r.state === 'empty') { msg.textContent = 'Type your answer first.'; return; }
          if (r.state === 'unreadable') { msg.textContent = r.unit ? (p.unit ? 'Type the number in ' + p.unit + '.' : 'Type just the number.') : 'Type a number, like 12.5.'; return; }
          if (r.prefix) { if (log) log.near('prefix'); msg.textContent = 'Check the prefix: this answer is in ' + p.unit + '.'; return; }
          if (r.state === 'lowest' || r.state === 'form' || r.state === 'decimal') { msg.textContent = r.say || 'Nearly: give it in the form asked for.'; return; }
          tries++;
          if (r.state === 'wrong' && tries < 2) { if (log) log.go(false); msg.textContent = 'Not quite. Check your working and have one more go.'; try { input.select(); } catch (e) { /* fine */ } return; }
          var right = r.state === 'right';
          locked = true;
          if (log) log.go(right, { final: true });
          input.readOnly = true;
          check.hidden = true;
          msg.textContent = '';
          answer.classList.add(right ? 'is-right' : 'is-wrong');
          after.appendChild(right ? U.h('p', { class: 'lw-drill-verdict is-right' }, U.icon('tick'), U.h('span', null, tries > 1 ? 'Right on the second go.' : 'Right.'))
            : U.h('p', { class: 'lw-drill-verdict is-wrong' }, 'The answer is ', drawText(U.h('strong', null), p.answer), '.'));
          after.appendChild(working(!right));
          fresh.textContent = 'Next problem';
          try { fresh.focus({ preventScroll: true }); } catch (e) { /* fine */ }
        }
      }
      problem();
      return box;
    }
    function practiceTab() {
      var wrap = U.h('div', { class: 'lw-practice' });
      if (drillIds.length) wrap.appendChild(drillEl || (drillEl = drills()));
      if (practice) {
        if (drillIds.length) wrap.appendChild(U.h('h3', { class: 'lw-practice-h' }, 'Put it into practice'));
        wrap.appendChild(reading(practice, 'Put it into practice'));
      }
      return wrap;
    }
    if (explain) addTab('explain', 'Explanation', function () { return reading(explain, 'The explanation'); });
    if (practice || drillIds.length) addTab('practice', 'Practice', practiceTab);
    function sheetTab(doc) {
      var secs = arr(doc && doc.sections).filter(function (s) { return s && arr(s.rules).length; });
      if (!secs.length || st.dead) return;
      addTab('sheet', 'Formula sheet', function () {
        return U.h('div', { class: 'lw-sheet' }, secs.map(function (s) {
          return U.h('section', { class: 'lw-sheet-sec' },
            U.h('h3', { class: 'lw-sheet-h' }, (s.lesson ? 'Lesson ' + s.lesson + ': ' : '') + str(s.title)),
            arr(s.rules).map(function (r) {
              return U.h('div', { class: 'lw-rule' },
                U.inline(U.h('p', { class: 'lw-rule-n' }), str(r.name)),
                str(r.formula) ? U.inline(U.h('p', { class: 'lw-rule-f' }), str(r.formula)) : null,
                str(r.symbols) ? U.inline(U.h('p', { class: 'lw-rule-s' }), str(r.symbols)) : null,
                str(r.note) ? U.inline(U.h('p', { class: 'lw-rule-note' }), str(r.note)) : null);
            }));
        }));
      });
      var saved = null;
      try { saved = localStorage.getItem(TAB_KEY); } catch (e) { /* fine */ }
      if (saved === 'sheet') pick('sheet', false);
    }
    if (U.store && U.store.sheet && typeof U.store.sheet.get === 'function') {
      Promise.resolve(U.store.sheet.get(tid)).then(sheetTab, function () { /* no sheet tab */ });
    }
    if (list.length) {
      var first = null;
      try { first = localStorage.getItem(TAB_KEY); } catch (e) { /* fine */ }
      pick(first, false);
    } else {
      body.appendChild(U.h('p', { class: 'muted' }, 'This lesson has no written explanation to show beside it.'));
    }

    root.insertBefore(out, root.firstChild);
    root.appendChild(panel);
    root.classList.add('lw');
    readFrame();

    return {
      change: function (c) { if (!st.dead && c && c.params && typeof c.params.step === 'number') setCur(c.params.step); },
      mount: function (m) { if (st.dead || !m || m === st.m) return; st.m = m; st.far = 0; readFrame(); },
      destroy: function () {
        st.dead = true;
        document.removeEventListener('pointerdown', outside, true);
        out.remove(); panel.remove(); root.classList.remove('lw');
      },
    };
  }

  U.lessonWide = { attach: attach };
})();
