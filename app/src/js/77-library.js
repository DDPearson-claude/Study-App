// The Library, the home (#/): ready-made courses only (Dan, 18 Oct: "material and content I can
// dive into when I feel like learning something new or brushing up"). Top to bottom: the look-up
// field (typing replaces the page below it with the lessons and courses that match), one row for the course he left open, one row for the puzzles in the box (while the box is shown: U.flags.puzzleBox), then the shelves
// as 76-shelves.js draws them, the shelves with nothing built yet folded under one line. Nothing on
// it is due or counts down, and a row with nothing to say is not drawn. It also queues the course
// pictures (35-art.js) and, once he has a course, asks once whether he wants them (below the
// shelves, never in the way), as Learn did.
// Design: docs/design/library-home/README.md; build order: docs/HANDOFF-build-library-home.md.
(function () {
  'use strict';
  var V = U.views, SH = U.shelves;
  function enc(x) { return encodeURIComponent(x); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many || one + 's'); }
  // "Trigonometry", "Trigonometry and Fractions", "Trigonometry, Fractions and 2 more".
  function names(list) {
    if (list.length <= 1) return list.join('');
    if (list.length === 2) return list[0] + ' and ' + list[1];
    return list.slice(0, 2).join(', ') + ' and ' + plural(list.length - 2, 'more', 'more');
  }
  // "A", "A and B", "A, B and C": every name.
  function andList(list) { return list.length <= 1 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]; }
  // The built courses on these shelves: tid -> {title, shelf}.
  function builtCourses(shelves) {
    var out = {};
    shelves.forEach(function (s) {
      SH.allCourses(s).forEach(function (c) { var tid = SH.built(c); if (tid && !out[tid]) out[tid] = { title: SH.str(c.title), shelf: s.__id }; });
    });
    return out;
  }

  // The course he left open: the most recently touched built course whose next lesson he has
  // begun or reached but not finished (progress.lastIdea, V.summary), or null.
  function leftOpen(topics, progress, built) {
    var best = null;
    topics.forEach(function (t) {
      if (!t || !built[t.id] || t.status !== 'ready') return;
      var p = progress[t.id];
      if (!p || !p.updatedAt) return;
      var s = V.summary(t, p);
      if (!s.current || s.allDone || !(s.started || s.done > 0)) return;
      if (!best || String(s.touched) > String(best.s.touched)) best = { t: t, s: s, p: p };
    });
    return best;
  }
  function openRow(best) {
    var t = best.t, s = best.s, title = V.asTitle(t.title || t.query);
    return U.h('a', { class: 'today-row lib-open', 'data-tone': V.toneOf(title, t), href: V.lessonHref(t.id, s.current.id, best.p || null), 'aria-label': 'Left open: ' + title + ', lesson ' + (s.index + 1) + ' of ' + s.total + ', ' + s.current.title },
      U.h('span', { class: 'lib-open-cover', 'aria-hidden': 'true' }, V.cover(t)),
      U.h('span', { class: 'today-text' },
        U.h('span', { class: 'lib-open-label' }, 'Left open · ' + title),
        U.h('strong', null, s.current.title),
        U.h('span', { class: 'lib-open-n' }, 'lesson ' + (s.index + 1) + ' of ' + s.total)),
      U.icon('arrow', 'today-go'));
  }
  // Today shows the same row while the puzzle box is hidden (60-today.js): its way to today's study.
  //   U.library.leftOpen(topics, progress, shelves) -> best | null;  U.library.openRow(best) -> Element
  U.library = {
    leftOpen: function (topics, progress, shelves) { return leftOpen(topics || [], progress || {}, builtCourses(shelves || [])); },
    openRow: openRow,
  };
  // The puzzle box: how many there are and from which courses, opening Today. Never "due".
  // Drawn only while the box is shown (U.flags.puzzleBox, 00-core.js).
  function boxRow(box, titleOf) {
    var from = box.courses.map(function (c) { return titleOf(c.tid); }).filter(Boolean);
    return U.h('a', { class: 'today-row lib-box', href: '#/today' },
      U.h('span', { class: 'today-ico', 'aria-hidden': 'true' }, U.icon('puzzle')),
      U.h('span', { class: 'today-text' },
        U.h('strong', null, plural(box.size, 'puzzle') + ' in the box'),
        U.h('span', { class: 'muted small' }, (from.length ? 'From ' + names(from) + ' · ' : '') + 'when you like')),
      U.icon('arrow', 'today-go'));
  }

  // A shelf with nothing built yet: a card that opens nothing, its tile grey, saying what is coming.
  function waitingCard(s) {
    var n = SH.allCourses(s).length;
    return U.h('div', { class: 'shelf-card is-waiting', 'data-tone': V.toneOf(SH.str(s.title)) },
      U.h('span', { class: 'shelf-ico', 'aria-hidden': 'true' }, U.icon('folder')),
      U.h('span', { class: 'shelf-body' },
        U.h('span', { class: 'shelf-title' }, SH.str(s.title)),
        SH.str(s.blurb) ? U.h('span', { class: 'shelf-blurb' }, SH.str(s.blurb)) : null,
        U.h('span', { class: 'shelf-meta' }, 'On the way · ' + (n ? 'about ' + plural(n, 'course') : 'courses to come'))));
  }
  function shelfMeta(s) {
    var f = SH.folders(s), all = SH.allCourses(s), b = all.filter(SH.built).length;
    return plural(f.length, 'folder') + ' · ' + plural(b, 'course') + ' built' + (all.length > b ? ' · ' + (all.length - b) + ' to come' : '');
  }

  // ---------- look up ----------
  // Plain matching: case-insensitive, every typed word must appear in the title or the one line;
  // titles first, then one lines, each in shelf order. Built courses only (a shelf course with a
  // tid), read from the topic docs the home already watches.
  var lookText = '';            // the field's words, kept while he browses the results and comes back
  var lessonLive = {};          // tid/iid -> true (ready to browse) | false (coming soon), for the visit
  var lessonRead = {};          // tid/iid -> the read in flight or done, shared by every draw of the results
  function wordsOf(q) { return String(q || '').toLowerCase().split(/\s+/).filter(Boolean); }
  function hasAll(text, ws) { text = String(text || '').toLowerCase(); return ws.every(function (w) { return text.indexOf(w) >= 0; }); }
  // -> {lessons: [{t, idea, k, course, inTitle}], courses: [{t, course, blurb}]}
  function lookUp(q, shelves, topics) {
    var ws = wordsOf(q), lessons = [], found = [], seen = {};
    if (!ws.length) return { lessons: lessons, courses: found };
    var byId = {};
    (topics || []).forEach(function (t) { if (t && t.id) byId[t.id] = t; });
    SH.order(shelves || []).forEach(function (s) {
      SH.allCourses(s).forEach(function (c) {
        var tid = SH.built(c), t = tid && byId[tid];
        if (!t || seen[tid] || t.status !== 'ready') return;
        seen[tid] = true;
        var course = V.asTitle(t.title || SH.str(c.title)), blurb = SH.str(c.blurb) || String(t.hook || '');
        if (hasAll(course + ' ' + SH.str(c.title) + ' ' + blurb, ws)) found.push({ t: t, course: course, blurb: blurb, inTitle: hasAll(course + ' ' + SH.str(c.title), ws) });
        (Array.isArray(t.ideas) ? t.ideas : []).forEach(function (idea, k) {
          if (!idea || !idea.id) return;
          var title = String(idea.title || ''), one = String(idea.oneLine || '');
          if (hasAll(title + ' ' + one, ws)) lessons.push({ t: t, idea: idea, k: k, course: course, inTitle: hasAll(title, ws) });
        });
      });
    });
    function titlesFirst(list) { return list.filter(function (x) { return x.inTitle; }).concat(list.filter(function (x) { return !x.inTitle; })); }
    return { lessons: titlesFirst(lessons), courses: titlesFirst(found) };
  }
  // A lesson row: the course's tone, the lesson's number, its title and one line, and where it is.
  // Whether it is ready to browse is read from its lesson doc (the first rows only); one not built
  // yet opens its course page.
  function lessonHit(h, check) {
    var key = h.t.id + '/' + h.idea.id, title = h.course, n = h.k + 1;
    var meta = U.h('span', { class: 'shelf-meta' }, title + ' · lesson ' + n);
    var row = U.h('a', { class: 'shelf-course', 'data-tone': V.toneOf(title, h.t), href: '#/t/' + enc(h.t.id) + '/' + enc(h.idea.id) },
      U.h('span', { class: 'shelf-n', 'aria-hidden': 'true' }, String(n)),
      U.h('span', { class: 'shelf-body' },
        U.h('span', { class: 'shelf-title' }, String(h.idea.title || '')),
        h.idea.oneLine ? U.line(U.h('span', { class: 'shelf-blurb' }), String(h.idea.oneLine)) : null,
        meta),
      U.icon('arrow', 'shelf-go'));
    function say(live) {
      meta.textContent = title + ' · lesson ' + n + ' · ' + (live ? 'ready to browse' : 'coming soon');
      meta.className = live ? 'shelf-ready' : 'shelf-meta';
      if (!live) row.setAttribute('href', '#/t/' + enc(h.t.id));
    }
    // One read per lesson per page load, however fast he types: the read in flight is shared
    // (audit, 13 Nov: 132 reads for twelve lessons while "power factor" was typed on a slow line).
    if (key in lessonLive) say(lessonLive[key]);
    else if (check) {
      if (!lessonRead[key]) lessonRead[key] = U.store.lesson.get(h.t.id, h.idea.id).then(function (d) { lessonLive[key] = U.store.lesson.state(d) === 'ready'; return lessonLive[key]; });
      lessonRead[key].then(say, function () { delete lessonRead[key]; /* says nothing more */ });
    }
    return U.h('li', null, row);
  }
  function courseHit(h) {
    var n = Array.isArray(h.t.ideas) ? h.t.ideas.length : 0;
    return U.h('li', null, U.h('a', { class: 'shelf-course', 'data-tone': V.toneOf(h.course, h.t), href: '#/t/' + enc(h.t.id) },
      U.h('span', { class: 'shelf-ico', 'aria-hidden': 'true' }, U.icon('folder')),
      U.h('span', { class: 'shelf-body' },
        U.h('span', { class: 'shelf-title' }, h.course),
        h.blurb ? U.h('span', { class: 'shelf-blurb' }, h.blurb) : null,
        U.h('span', { class: 'shelf-meta' }, 'Course · ' + plural(n, 'lesson'))),
      U.icon('arrow', 'shelf-go')));
  }
  var CHECK = 12;   // lesson docs read per look-up, for "ready to browse" or "coming soon"

  U.routes.add('#/', function (params, ctx) {
    var eyebrow = U.h('p', { class: 'eyebrow' }, V.greeting());
    // Look up: the one search in the app.
    var look = U.h('input', { class: 'input ask-input lib-look-input', id: 'lib-look', type: 'search', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search', maxlength: '80', placeholder: 'Look up a lesson' });
    var clear = U.h('button', { class: 'lib-look-clear', type: 'button', 'aria-label': 'Clear the look-up', hidden: true }, U.icon('close'));
    var lookBox = U.h('div', { class: 'lib-look', role: 'search' },
      U.h('label', { class: 'visually-hidden', for: 'lib-look' }, 'Look up a lesson'),
      U.h('span', { class: 'lib-look-ico', 'aria-hidden': 'true' }, U.icon('search')), look, clear);
    var countLine = U.h('p', { class: 'lib-count', role: 'status', hidden: true });
    var results = U.h('section', { class: 'lib-results', 'aria-label': 'Look-up results', hidden: true });
    var openBox = U.h('div', { class: 'lib-row-open' }), boxBox = U.h('div', { class: 'lib-row-box' });
    // The Problem generator (57-generator.js) is always there: practice needs no course open.
    var genBox = U.h('div', { class: 'lib-row-gen' }, U.h('a', { class: 'today-row lib-gen', href: '#/generator' },
      U.h('span', { class: 'today-ico', 'aria-hidden': 'true' }, U.icon('dice')),
      U.h('span', { class: 'today-text' }, U.h('strong', null, 'Problem generator'), U.h('span', { class: 'muted small' }, 'Tick your topics, a fresh problem every tap')),
      U.icon('arrow', 'today-go')));
    // Strengths and weak spots (79-strengths.js): every answer he gives, as a chart of where to work.
    var weakBox = U.strengths ? U.h('div', { class: 'lib-row-weak' }, U.h('a', { class: 'today-row lib-weak', href: U.strengths.href() },
      U.h('span', { class: 'today-ico', 'aria-hidden': 'true' }, U.icon('chart')),
      U.h('span', { class: 'today-text' }, U.h('strong', null, 'Strengths and weak spots'), U.h('span', { class: 'muted small' }, 'Where you\'re strong, and where to work')),
      U.icon('arrow', 'today-go'))) : null;
    var rows = U.h('div', { class: 'lib-rows' }, openBox, boxBox, genBox, weakBox);
    var liveBox = U.h('div', { class: 'lib-live' });
    var shelvesBox = U.h('div', { class: 'shelf-grid' }, U.h('div', { class: 'skeleton', style: 'height:96px;border-radius:18px' }));
    var laterBox = U.h('div', { class: 'lib-later' });
    var artBox = U.h('div', { class: 'lib-art' });
    var page = U.h('div', { class: 'lib-body' }, rows,
      U.h('section', { class: 'lib-shelves', 'aria-labelledby': 'lib-shelves-h' },
        U.h('h2', { class: 'eyebrow', id: 'lib-shelves-h' }, 'Shelves'), liveBox, shelvesBox, laterBox),
      artBox);
    ctx.view.appendChild(U.h('div', { class: 'lib-page lib-home' },
      U.h('header', { class: 'page-head' }, eyebrow, U.h('h1', null, 'Your library')),
      lookBox, countLine, results, page));

    // Hello by first name when the runtime knows it.
    if (U.rt.user && U.rt.user.me) {
      Promise.resolve(U.rt.user.me()).then(function (me) {
        var first = me && me.name ? String(me.name).trim().split(/\s+/)[0] : '';
        if (first && ctx.alive()) eyebrow.textContent = V.greeting() + ', ' + first;
      }, function () {});
    }

    // --- what the rows read: the shelves, the topics, his progress and the box ---
    var shelves = null, topics = null, progress = null, box = null;
    var ui = { later: null };   // the planned shelves' fold, as he left it across a redraw
    function built() { return builtCourses(shelves || []); }
    function titleOf(tid) {
      var t = (topics || []).filter(function (x) { return x && x.id === tid; })[0], b = built()[tid];
      return t ? V.asTitle(t.title || t.query) : b ? b.title : '';
    }
    var openSig = null, boxSig = null;
    function paintRows() {
      var best = shelves && topics && progress ? leftOpen(topics, progress, built()) : null;
      var os = best ? [best.t.id, best.s.current.id, best.s.index, best.s.total, best.t.title, best.t.hue].join('|') : '';
      if (os !== openSig) { openSig = os; U.clear(openBox); if (best) openBox.appendChild(openRow(best)); }
      var bs = box && box.size > 0 && topics ? JSON.stringify(box) + '|' + box.courses.map(function (c) { return titleOf(c.tid); }).join('|') : '';
      if (bs !== boxSig) { boxSig = bs; U.clear(boxBox); if (bs) boxBox.appendChild(boxRow(box, titleOf)); }
    }
    function loadProgress() {
      U.store.progress.all().then(function (r) { if (ctx.alive()) { progress = r || {}; paintRows(); if (shelves && wide()) paintShelves(); } }, function (e) { console.warn('progress', e); });
    }
    loadProgress();
    if (U.flags.puzzleBox && U.review && typeof U.review.box === 'function') {
      Promise.resolve().then(function () { return U.review.box(); }).then(function (b) { if (ctx.alive()) { box = b; paintRows(); } }, function (e) { console.warn('box', e); });
    }

    // --- look up: results in place of the page below the field; cleared, the page comes back ---
    function search() {
      var q = look.value.replace(/\s+/g, ' ').trim();
      lookText = look.value;
      clear.hidden = !look.value;
      if (!q) { results.hidden = true; U.clear(results); countLine.textContent = ''; countLine.hidden = true; page.hidden = false; return; }
      page.hidden = true; results.hidden = false; countLine.hidden = false;
      if (!shelves || !topics) { countLine.textContent = 'Looking…'; return; }   // drawn again when they arrive
      var r = lookUp(q, shelves, topics);
      U.clear(results);
      if (!r.lessons.length && !r.courses.length) {
        countLine.textContent = '0 lessons';
        results.appendChild(U.h('p', { class: 'muted lib-none' }, 'Nothing called that yet. Try a word from the lesson\'s title.'));
        return;
      }
      countLine.textContent = [r.lessons.length || !r.courses.length ? plural(r.lessons.length, 'lesson') : null, r.courses.length ? plural(r.courses.length, 'course') : null].filter(Boolean).join(' · ');
      if (r.lessons.length) results.appendChild(U.h('ol', { class: 'shelf-courses lib-hits' }, r.lessons.map(function (h, i) { return lessonHit(h, i < CHECK); })));
      if (r.courses.length) results.appendChild(U.h('ul', { class: 'shelf-courses lib-hits is-courses' }, r.courses.map(courseHit)));
    }
    look.addEventListener('input', search);
    look.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && look.value) { e.preventDefault(); look.value = ''; search(); }
      if (e.key === 'Enter') { e.preventDefault(); try { look.blur(); } catch (x) { /* fine */ } }   // the keyboard goes; the results stay
    });
    clear.addEventListener('click', function () { look.value = ''; search(); look.focus(); });
    if (lookText) { look.value = lookText; search(); }

    // Course pictures: the ones still to draw are queued; the question is asked once.
    // invite: null (none shown) | 'asking' (the card is up) | 'answered' (his answer, said back).
    var invite = null, hasCourse = false;
    function paintInvite() {
      if (invite === 'answered') return;
      var ask = !!U.art && !!(U.settings && U.settings.loaded) && !U.art.asked() && hasCourse;
      if (!ask) { if (invite) { U.clear(artBox); invite = null; } return; }
      if (invite) return;
      invite = 'asking';
      U.art.available().then(function (ok) {
        if (!ctx.alive() || invite !== 'asking') return;
        if (!ok || U.art.asked()) { invite = null; return; }
        U.clear(artBox).appendChild(V.artInvite(function (note) {
          if (!note || !ctx.alive()) return;
          var had = artBox.contains(document.activeElement);
          invite = 'answered';
          var p = U.h('p', { class: 'muted small art-note', tabindex: '-1', role: 'status' }, note);
          U.clear(artBox).appendChild(p);
          if (had || document.activeElement === document.body) p.focus();
        }));
      });
    }
    var offPrefs = U.on('prefs', paintInvite);
    var stopTopics = U.store.topics.watch(function (list) {
      if (!ctx.alive()) return;
      list = list || [];
      topics = list;
      hasCourse = list.some(function (t) { return t && t.status === 'ready'; });
      if (U.art) { U.art.want(list); paintInvite(); }
      paintRows();
      if (shelves && wide()) paintShelves();
      if (look.value.trim()) search();
    }, function () { /* the shelves still show; the rows and pictures wait for the next visit */ });

    // The shelves, live. A watch that stops once they are shown keeps them and says so above them
    // until its next snapshot (V.liveError); before they are shown it says "Reconnecting…" while
    // the store retries, and only a refusal is an error, with Try again.
    function paintShelves() {
      var list = SH.order(shelves.filter(function (s) { return U.validId(s.__id) && SH.str(s.title) && SH.folders(s).length; }));
      var ready = list.filter(function (s) { return SH.allCourses(s).some(SH.built); }), later = list.filter(function (s) { return ready.indexOf(s) < 0; });
      U.clear(shelvesBox); U.clear(laterBox);
      if (!list.length && U.rt.savedLate()) { shelvesBox.appendChild(V.savedLate('your shelves')); return; }
      if (!list.length) { shelvesBox.appendChild(U.h('p', { class: 'muted' }, 'Nothing to show here yet.')); return; }
      // On a laptop each shelf opens out on the home: its folders, and every built course in them
      // as a card with where he is (Dan, 8 Dec: laptop first). A phone keeps the shelf cards.
      if (wide()) {
        shelvesBox.className = 'lib-shelves-wide';
        ready.forEach(function (s) { shelvesBox.appendChild(shelfSection(s)); });
      } else {
        shelvesBox.className = 'shelf-grid';
        ready.forEach(function (s) { shelvesBox.appendChild(SH.card('#/shelf/' + enc(s.__id), SH.str(s.title), SH.str(s.blurb), shelfMeta(s))); });
      }
      if (!later.length) return;
      // Nothing built anywhere yet: the planned shelves are all there is, so they show.
      var open = ui.later == null ? !ready.length : ui.later;
      laterBox.appendChild(U.h('details', { class: 'lib-fold', open: open, on: { toggle: function (e) { ui.later = !!e.target.open; } } },
        U.h('summary', null, U.h('span', null, (later.length === 1 ? '1 more shelf planned: ' : later.length + ' more shelves planned: ') + andList(later.map(function (s) { return SH.str(s.title); }))),
          U.h('span', { class: 'lsn-chev', 'aria-hidden': 'true' }, U.icon('back'))),
        U.h('div', { class: 'lib-fold-body shelf-grid' }, later.map(waitingCard))));
    }
    // The laptop's shelves (paintShelves): the layout and the window decide, and a change between
    // them draws the shelves again.
    var wideQ = window.matchMedia ? window.matchMedia('(min-width: 1100px)') : null;
    function wide() { return document.documentElement.getAttribute('data-layout') === 'laptop' && !!(wideQ && wideQ.matches); }
    var wasWide = wide();
    function relayout() { var w = wide(); if (w !== wasWide) { wasWide = w; if (shelves) paintShelves(); } }
    if (wideQ && wideQ.addEventListener) wideQ.addEventListener('change', relayout);
    var offLayout = U.on ? U.on('layout', relayout) : null;
    function courseCard(c) {
      var tid = SH.built(c), title = SH.str(c.title);
      var t = (topics || []).filter(function (x) { return x && x.id === tid; })[0] || null;
      var sm = t ? V.summary(t, (progress || {})[tid]) : null;
      var where = !sm || !sm.total ? 'Ready to browse' : sm.allDone ? 'Finished' : (sm.started || sm.done > 0) ? 'Lesson ' + (sm.index + 1) + ' of ' + sm.total : plural(sm.total, 'lesson');
      var pct = sm && sm.total ? Math.round(100 * sm.done / sm.total) : 0;
      return U.h('a', { class: 'lib-course' + (sm && sm.allDone ? ' is-done' : ''), href: '#/t/' + enc(tid), 'data-tone': V.toneOf(title, t) },
        U.h('span', { class: 'lib-course-t' }, title),
        SH.str(c.blurb) ? U.h('span', { class: 'lib-course-b' }, SH.str(c.blurb)) : null,
        U.h('span', { class: 'lib-course-m' }, U.h('span', null, where),
          U.h('span', { class: 'lib-course-bar', 'aria-hidden': 'true' }, U.h('i', { style: 'width:' + pct + '%' }))));
    }
    function shelfSection(s) {
      var sid = s.__id, title = SH.str(s.title);
      var parts = SH.folders(s).map(function (f) {
        var list = SH.courses(f), ready = list.filter(SH.built), more = list.length - ready.length;
        if (!ready.length) return null;
        return U.h('div', { class: 'lib-folder' },
          U.h('h3', { class: 'lib-folder-h' }, U.h('a', { href: '#/shelf/' + enc(sid) + '/' + enc(f.id) }, SH.str(f.title))),
          U.h('div', { class: 'lib-cgrid' }, ready.map(courseCard)),
          more ? U.h('p', { class: 'muted small lib-folder-more' }, U.h('a', { class: 'linkish', href: '#/shelf/' + enc(sid) + '/' + enc(f.id) }, more === 1 ? '1 more course coming' : more + ' more courses coming')) : null);
      }).filter(Boolean);
      return U.h('section', { class: 'lib-shelf', 'data-tone': V.toneOf(title), 'aria-label': title },
        U.h('header', { class: 'lib-shelf-head' },
          U.h('h2', { class: 'lib-shelf-h' }, U.h('a', { href: '#/shelf/' + enc(sid) }, title)),
          U.h('span', { class: 'lib-shelf-meta' }, shelfMeta(s))),
        SH.str(s.blurb) ? U.h('p', { class: 'muted lib-shelf-blurb' }, SH.str(s.blurb)) : null,
        parts);
    }
    var shown = false;
    var stopShelves = U.store.shelves.watch(function (list) {
      if (!ctx.alive()) return;
      shown = true;
      U.clear(liveBox);
      shelves = list || [];
      paintShelves();
      paintRows();
      if (look.value.trim()) search();
    }, function (e, info) {
      if (!ctx.alive()) return;
      if (shown) { if (!info || !info.retrying) U.clear(liveBox).appendChild(V.liveError('Your shelves', e)); return; }
      U.clear(shelvesBox).appendChild(V.loadError('Your shelves', e, V.reconnecting(e, info)));
    });
    return function () { stopShelves(); stopTopics(); offPrefs(); if (offLayout) offLayout(); if (wideQ && wideQ.removeEventListener) wideQ.removeEventListener('change', relayout); };
  }, { tab: 'library', title: 'Your library', screen: 'library' });
})();
