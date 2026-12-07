// Strengths and weak spots (Dan, 7 Dec: "Across my entire course track which questions I get wrong
// from which categories and how often then take this data and put it into a weaknesses chart so I
// can see where I'm generally pretty good and where I need work ... dynamic in nature as everything I
// do some revision the chart should be updating in real time ... Put this in its own page").
// #/strengths (?topic=<tid> opens on that course). Drawn from the answer log (58-answers.js),
// watched, so an answer saved on any device redraws it at once. Facts only, no streaks, no guilt:
//   the filters        one row: Last 7 days / Last 30 days / All time, then a chip per course
//   the figures        right first time (the ink tile, with the change on the period before),
//                      answers, right in the end, areas to work on
//   Practise next      the weakest area with enough answers, and the ways to practise it (amber:
//                      what is due)
//   By area            the weakness chart: a row per lesson (or generator topic), weakest first; its
//                      last 20 answers as a strip (ink: right first time; ink ring: right on a later
//                      go; red: missed), its score (right first time over those answers) and band
//                      in words; a row opens to the questions in it, missed most first, and links
//   Over time          right first time per day (a week or a month) or per week (all time), a 2 px
//                      ink line with a crosshair and its numbers in a table
//   Questions you miss most, Nearly there (right amounts not finished, named slips), Strongest
//   How this works     the rules, said once
// Colour keeps its meaning: ink is progress, red is mistakes, amber is what to practise next; every
// band is also said in words, and every figure is printed, so nothing rests on colour or hover.
(function () {
  'use strict';
  if (!U.routes) return;
  var h = U.h;
  var KEY = 'mu.strengths';
  var RANGES = [['7', '7 days'], ['30', '30 days'], ['all', 'All time']];
  var BAND = {
    work: { label: 'Needs work', cls: 'is-work' },
    there: { label: 'Getting there', cls: 'is-there' },
    strong: { label: 'Strong', cls: 'is-strong' },
    few: { label: 'Too few to tell', cls: 'is-few' },
  };
  var SVGNS = 'http://www.w3.org/2000/svg';

  function pct(r) { return r == null ? '—' : Math.round(r * 100) + '%'; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many || one + 's'); }
  function recall() { try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function remember(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* not kept on this device */ } }
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function S(tag, attrs, text) {
    var el = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] != null) el.setAttribute(k, String(attrs[k])); });
    if (text != null) el.textContent = String(text);
    return el;
  }
  function label(text, cls) { return h('p', { class: 'sw-label' + (cls ? ' ' + cls : '') }, text); }
  function topicOf(topics, tid) { return (topics || []).filter(function (t) { return t && (t.id || t.__id) === tid; })[0] || null; }
  function sets() { return U.drill && U.drill.sets ? U.drill.sets : []; }
  function setOf(id) { return sets().filter(function (s) { return s.id === id; })[0] || null; }
  function skillsOfGroup(setId, grp) {
    var s = setOf(setId), g = s ? s.groups.filter(function (x) { return x.id === grp; })[0] : null;
    return g ? g.skills.map(function (k) { return k.id; }) : [];
  }
  // Fresh problems for an area: its generator topic, or the topic of its course's own set that
  // matches the lesson (the set's topics run in lesson order).
  function practiseHref(a, topics) {
    if (!U.generator) return null;
    if (a.set && a.grp) { var ids = skillsOfGroup(a.set, a.grp); if (ids.length) return U.generator.href(ids, null, a.set); }
    var t = a.tid ? topicOf(topics, a.tid) : null, s = t && t.drillSet ? setOf(t.drillSet) : null;
    if (!s || !Array.isArray(t.ideas) || t.ideas.length !== s.groups.length) return null;
    var k = -1;
    t.ideas.forEach(function (x, i) { if (x && x.id === a.iid) k = i; });
    return k >= 0 ? U.generator.href(s.groups[k].skills.map(function (x) { return x.id; }), null, s.id) : null;
  }
  function lessonHref(tid, iid) { return '#/t/' + encodeURIComponent(tid) + '/' + encodeURIComponent(iid); }
  function subHref(sub, a) {
    if (sub.kind === 'skill' && U.generator) return U.generator.href([sub.skill], sub.lv || null, sub.set || a.set || null);
    var tid = sub.tid || a.tid, iid = sub.iid || a.iid;
    if (!tid || !iid || a.gone) return null;
    if (sub.kind === 'problem' && U.problems) return U.problems.href(tid, iid);
    return lessonHref(tid, iid);
  }
  function subLink(sub) { return sub.kind === 'skill' ? 'Practise it' : sub.kind === 'problem' ? 'Work the problems' : 'Open the lesson'; }
  // A question's own words: the generator's problem with its fraction and power marks, else the
  // lesson's text with its key-term marks (U.inline: text only).
  function words(el, text, gen) { return gen && U.generator ? U.generator.draw(el, text) : U.inline(el, String(text || '')); }

  // ---------- the screen ----------
  function screen(params, ctx) {
    var q = ctx.query || {}, was = recall();
    var st = {
      range: was.range === '7' || was.range === '30' || was.range === 'all' ? was.range : 'all',
      course: q.topic && U.validId(q.topic) ? 'c|' + q.topic : 'all',
      open: {}, docs: null, topics: null, error: null, seen: 0, stops: [], keys: null, fresh: {},
    };
    var root = h('div', { class: 'sw' });
    ctx.view.appendChild(root);
    var liveText = h('span', { class: 'sw-live-text' }, 'Loading your answers…');
    var live = h('p', { class: 'sw-live', 'aria-hidden': 'true' }, h('span', { class: 'sw-live-dot' }), liveText);
    var filters = h('div', { class: 'sw-filters' });
    var body = h('div', { class: 'sw-body' }, h('div', { class: 'skeleton', style: { height: '132px', borderRadius: '16px' } }), h('div', { class: 'skeleton', style: { height: '320px', borderRadius: '16px' } }));
    var tip = h('div', { class: 'sw-tip', role: 'tooltip', hidden: true });
    root.appendChild(h('header', { class: 'page-head sw-head' },
      h('p', { class: 'eyebrow' }, 'Strengths and weak spots'),
      h('h1', { tabindex: '-1' }, 'Where you\'re strong, and where to work'),
      h('p', { class: 'sw-lead' }, 'Every answer you give, in lessons, problem sets and the problem generator, counts here. It updates as you go.'),
      live));
    root.appendChild(filters);
    root.appendChild(body);
    document.body.appendChild(tip);
    st.stops.push(function () { tip.remove(); });

    // Course names and lesson titles, and the answers themselves, watched.
    var topicsP = U.store.topics.list().then(function (t) { st.topics = t || []; }, function () { st.topics = []; });
    topicsP.then(function () { if (ctx.alive()) draw(false); });
    st.stops.push(U.store.answers.watch(function (docs) {
      if (!ctx.alive()) return;
      var fresh = st.docs !== null;
      st.docs = docs || [];
      st.error = null;
      if (st.topics) draw(fresh);
    }, function (e, info) {
      if (!ctx.alive()) return;
      if (info && info.retrying) return;
      st.error = e;
      if (st.docs === null) { st.docs = []; if (st.topics) draw(false); }
      liveText.textContent = e && e.code === 'unavailable' ? 'Reconnecting…' : 'Stopped updating';
    }));
    var ro = null;
    if (typeof ResizeObserver === 'function') {
      var lastW = 0;
      ro = new ResizeObserver(function () { var w = Math.round(root.getBoundingClientRect().width); if (Math.abs(w - lastW) > 8) { lastW = w; redrawTrend(); } });
      ro.observe(root);
      st.stops.push(function () { ro.disconnect(); });
    }
    var redrawTrend = function () {};

    function draw(fresh) {
      if (st.docs === null || !st.topics) return;
      var A = U.answers, recs = A.records(st.docs);
      // Answers that arrived since the last drawing, to bring their strip cells in gently.
      var keys = {};
      st.fresh = {};
      recs.forEach(function (r) { keys[r.key] = true; if (fresh && st.keys && !st.keys[r.key]) st.fresh[r.key] = true; });
      st.keys = keys;
      var m = A.model(recs, { topics: st.topics, sets: sets(), range: st.range, course: st.course, now: Date.now() });
      // Keep the focus on what had it (a filter, a row's button) through a redraw.
      var had = document.activeElement && root.contains(document.activeElement) ? document.activeElement.getAttribute('data-key') : null;
      if (recs.length) drawFilters(m); else U.clear(filters);
      U.clear(body);
      if (!recs.length) body.appendChild(empty());
      else if (!m.total) body.appendChild(noneHere(m));
      else {
        body.appendChild(figures(m));
        var nx = nextTile(m);
        if (nx) body.appendChild(nx);
        body.appendChild(areasTile(m, fresh));
        body.appendChild(trendTile(m));
        var mm = missedTile(m);
        if (mm) body.appendChild(mm);
        var pair = [nearTile(m), strongTile(m)].filter(Boolean);
        if (pair.length) body.appendChild(h('div', { class: 'sw-pair' + (pair.length === 1 ? ' is-one' : '') }, pair));
      }
      body.appendChild(howTile());
      liveText.textContent = st.error ? liveText.textContent : 'Live · ' + plural(recs.length, 'answer') + ' counted';
      if (fresh && recs.length > st.seen && !reduced()) { live.classList.remove('is-fresh'); void live.offsetWidth; live.classList.add('is-fresh'); }
      st.seen = recs.length;
      if (had) { var back = root.querySelector('[data-key="' + had + '"]'); if (back) try { back.focus({ preventScroll: true }); } catch (e) { /* gone */ } }
    }

    // ---------- the filters (one row above everything they scope) ----------
    function drawFilters(m) {
      U.clear(filters);
      var range = h('div', { class: 'sw-seg', role: 'group', 'aria-label': 'Time' }, RANGES.map(function (r) {
        return h('button', { class: 'chip', type: 'button', 'data-key': 'range-' + r[0], 'aria-pressed': String(st.range === r[0]), on: { click: function () {
          if (st.range === r[0]) return;
          st.range = r[0];
          remember({ range: st.range });
          draw(false);
        } } }, r[1]);
      }));
      filters.appendChild(range);
      var list = m.courses.slice();
      if (st.course !== 'all' && !list.some(function (c) { return c.id === st.course; })) {
        var t = st.course.indexOf('c|') === 0 ? topicOf(st.topics, st.course.slice(2)) : null;
        list.push({ id: st.course, title: t ? t.title : 'This course', n: 0 });
      }
      if (list.length < 2 && st.course === 'all') return;
      var chips = [{ id: 'all', title: 'Everything' }].concat(list);
      filters.appendChild(h('div', { class: 'sw-courses', role: 'group', 'aria-label': 'Course' }, chips.map(function (c) {
        return h('button', { class: 'chip chip-soft', type: 'button', 'data-key': 'course-' + c.id, 'aria-pressed': String(st.course === c.id), on: { click: function () {
          if (st.course === c.id) return;
          st.course = c.id;
          st.open = {};
          draw(false);
        } } }, c.title);
      })));
    }

    // ---------- the figures ----------
    function figures(m) {
      var sub = '';
      if (m.prev && m.prev.total >= U.answers.FEW && m.rate != null) {
        var d = Math.round((m.rate - m.prev.rate) * 100), span = m.range === '7' ? 'the 7 days before' : 'the 30 days before';
        sub = d > 0 ? 'Up ' + plural(d, 'point') + ' on ' + span : d < 0 ? 'Down ' + plural(-d, 'point') + ' on ' + span : 'The same as ' + span;
      } else if (m.week && m.range === 'all') sub = 'Last 7 days: ' + pct(m.week.rate) + ' of ' + plural(m.week.total, 'answer');
      else sub = 'Of ' + plural(m.total, 'answer');
      var work = m.work.length;
      return h('section', { class: 'sw-figs', 'aria-label': 'Your figures' },
        h('div', { class: 'sw-t sw-t-ink sw-hero' }, label('Right first time'), h('p', { class: 'sw-big' }, pct(m.rate)), h('p', { class: 'sw-sub' }, sub)),
        h('div', { class: 'sw-t sw-t-white' }, label('Answers'), h('p', { class: 'sw-mid' }, String(m.total)), h('p', { class: 'sw-sub' }, 'On ' + plural(m.days, 'study day'))),
        h('div', { class: 'sw-t sw-t-white' }, label('Right in the end'), h('p', { class: 'sw-mid' }, pct(m.okRate)), h('p', { class: 'sw-sub' }, 'With a second go')),
        h('div', { class: 'sw-t ' + (work ? 'sw-t-warn' : 'sw-t-white') }, label('To work on', work ? 'is-red' : ''), h('p', { class: 'sw-mid' }, String(work)),
          h('p', { class: 'sw-sub' }, work ? (work === 1 ? 'Area: ' : 'Weakest: ') + m.work[0].title : m.areas.some(function (a) { return a.band !== 'few'; }) ? 'No area under 60%' : 'Answer a few more to tell')));
    }

    // ---------- Practise next ----------
    function nextTile(m) {
      var a = m.next;
      if (!a) return null;
      var links = [];
      var gen = practiseHref(a, st.topics);
      if (gen) links.push(h('a', { class: 'btn small', href: gen, 'data-key': 'next-gen' }, 'Fresh problems'));
      if (a.tid && a.iid && !a.gone && a.ready && U.problems) links.push(h('a', { class: 'btn small secondary', href: U.problems.href(a.tid, a.iid) }, 'Its problem set'));
      if (a.tid && a.iid && !a.gone) links.push(h('a', { class: 'btn small secondary', href: lessonHref(a.tid, a.iid) }, 'Open the lesson'));
      return h('section', { class: 'sw-t sw-t-next', 'aria-labelledby': 'sw-next-h' },
        h('div', { class: 'sw-next-pin', 'aria-hidden': 'true' }),
        label('Practise next'),
        h('h2', { class: 'sw-next-h', id: 'sw-next-h' }, a.num ? h('span', { class: 'sw-num' }, String(a.num)) : null, a.title),
        h('p', { class: 'sw-next-why' }, pct(a.rate) + ' right first time over its last ' + plural(a.recent.length, 'answer') + (st.course === 'all' ? ', in ' + a.courseTitle : '') + '.'),
        links.length ? h('div', { class: 'sw-next-go' }, links) : null);
    }

    // ---------- By area: the weakness chart ----------
    function areasTile(m, fresh) {
      var multi = st.course === 'all' && m.courses.length > 1;
      var list = h('ol', { class: 'sw-areas' }, m.areas.map(function (a, i) { return areaRow(a, multi, fresh, i); }));
      return h('section', { class: 'sw-t sw-t-white sw-chart', 'aria-labelledby': 'sw-areas-h' },
        h('div', { class: 'sw-chart-head' },
          h('h2', { class: 'sw-label', id: 'sw-areas-h' }, 'By area, weakest first'),
          h('ul', { class: 'sw-key', 'aria-label': 'Key' },
            h('li', null, h('i', { class: 'sw-c is-first', 'aria-hidden': 'true' }), 'Right first time'),
            h('li', null, h('i', { class: 'sw-c is-later', 'aria-hidden': 'true' }), 'Right on a later go'),
            h('li', null, h('i', { class: 'sw-c is-missed', 'aria-hidden': 'true' }), 'Missed'))),
        h('p', { class: 'sw-note' }, 'Each strip is an area\'s last ' + U.answers.RECENT + ' answers, oldest first. Its score is the share right first time.'),
        list);
    }
    function cellText(r) {
      return (r.first ? 'Right first time' : r.ok === true ? 'Right on go ' + r.tries : r.shown ? 'Missed: the answer was shown' : 'Missed') + ', ' + U.when(r.at);
    }
    function strip(a, fresh) {
      var first = 0, later = 0, missed = 0;
      var cells = a.recent.map(function (r, i) {
        var cls = r.first ? 'is-first' : r.ok === true ? 'is-later' : 'is-missed';
        if (r.first) first++; else if (r.ok === true) later++; else missed++;
        var c = h('i', { class: 'sw-c ' + cls + (fresh && st.fresh[r.key] && !reduced() ? ' is-new' : '') });
        c.addEventListener('pointerenter', function () { showTip(c, cellText(r), r.q || '', r.src === 'gen'); });
        c.addEventListener('pointerleave', function (ev) { if (ev.pointerType === 'mouse') hideTip(); });
        return c;
      });
      return h('div', { class: 'sw-strip', role: 'img', 'aria-label': 'Last ' + plural(a.recent.length, 'answer') + ': ' + first + ' right first time, ' + later + ' right on a later go, ' + missed + ' missed' }, cells);
    }
    function areaRow(a, multi, fresh, i) {
      var b = BAND[a.band], id = 'sw-a-' + i, open = !!st.open[a.key];
      var meta = a.band === 'few'
        ? plural(a.n, 'answer') + ' so far. ' + U.answers.FEW + ' are needed to tell.'
        : a.firstRecent + ' of ' + a.recent.length + ' right first time · ' + plural(a.missed, 'missed', 'missed') + (a.n > a.recent.length ? ' · ' + a.n + ' in all' : '');
      var detail = h('div', { class: 'sw-detail', id: id, hidden: !open });
      if (open) fillDetail(detail, a);
      var btn = h('button', { class: 'sw-row-head', type: 'button', 'aria-expanded': String(open), 'aria-controls': id, 'data-key': 'area-' + a.key, on: { click: function () {
        var now = !st.open[a.key];
        if (now) st.open[a.key] = true; else delete st.open[a.key];
        btn.setAttribute('aria-expanded', String(now));
        detail.hidden = !now;
        if (now && !detail.firstChild) fillDetail(detail, a);
      } } },
        h('span', { class: 'sw-row-name' },
          a.num ? h('span', { class: 'sw-num', 'aria-hidden': 'true' }, String(a.num)) : null,
          h('span', { class: 'sw-row-title' }, h('strong', null, a.title), multi ? h('span', { class: 'sw-row-course' }, a.courseTitle) : null)),
        h('span', { class: 'sw-score' + (a.rate == null ? ' is-none' : '') }, pct(a.rate)),
        h('span', { class: 'sw-chev', 'aria-hidden': 'true' }));
      return h('li', { class: 'sw-row ' + b.cls }, btn, strip(a, fresh),
        h('div', { class: 'sw-row-foot' }, h('p', { class: 'sw-meta' }, meta), h('span', { class: 'sw-band ' + b.cls }, b.label)), detail);
    }
    function fillDetail(el, a) {
      U.clear(el);
      var subs = a.subs.slice(0, 8);
      el.appendChild(h('p', { class: 'sw-label' }, a.subs.length === 1 ? 'The question here' : 'Its questions, missed most first'));
      el.appendChild(h('ul', { class: 'sw-subs' }, subs.map(function (s) {
        var gen = s.kind === 'skill', href = subHref(s, a);
        return h('li', { class: 'sw-sub-row' },
          h('div', { class: 'sw-sub-text' },
            words(h('p', { class: 'sw-sub-title' }), s.title, false),
            s.detail ? words(h('p', { class: 'sw-sub-detail' }), s.detail, false) : null,
            gen && s.example ? words(h('p', { class: 'sw-sub-detail' }, 'Last missed: '), s.example, true) : null,
            h('p', { class: 'sw-sub-count' + (s.wrong ? ' is-red' : '') }, s.wrong ? 'Missed first time ' + s.wrong + ' of ' + plural(s.n, 'time') : 'Right first time ' + (s.n === 1 ? 'once' : 'all ' + s.n + ' times'))),
          href ? h('a', { class: 'sw-sub-go', href: href }, subLink(s), U.icon('arrow')) : null);
      })));
      if (a.subs.length > subs.length) el.appendChild(h('p', { class: 'sw-note' }, 'And ' + plural(a.subs.length - subs.length, 'more question') + ' answered right first time.'));
      if (a.change && Math.abs(a.change.points) >= 10) {
        el.appendChild(h('p', { class: 'sw-change' }, (a.change.points > 0 ? 'Getting better: up ' : 'Down ') + plural(Math.abs(a.change.points), 'point') + ', from ' + pct(a.change.from) + ' in your earlier answers here to ' + pct(a.change.to) + ' in the later ones.'));
      }
      if (a.slips) el.appendChild(h('p', { class: 'sw-note' }, plural(a.slips, 'answer was a usual slip', 'answers were usual slips') + ' the lesson warns about.'));
      var links = [];
      var gen = practiseHref(a, st.topics);
      if (gen) links.push(h('a', { class: 'btn small', href: gen }, 'Fresh problems'));
      if (a.tid && a.iid && !a.gone && a.ready && U.problems) links.push(h('a', { class: 'btn small secondary', href: U.problems.href(a.tid, a.iid) }, 'Its problem set'));
      if (a.tid && a.iid && !a.gone) links.push(h('a', { class: 'btn small secondary', href: lessonHref(a.tid, a.iid) }, 'Open the lesson'));
      if (links.length) el.appendChild(h('div', { class: 'sw-detail-go' }, links));
    }

    // ---------- Over time ----------
    function trendTile(m) {
      var wrap = h('div', { class: 'sw-plot' });
      var said = h('p', { class: 'visually-hidden', 'aria-live': 'polite' });
      var unit = m.series.length && m.series[0].unit === 'week' ? 'week' : 'day';
      var withData = m.series.filter(function (b) { return b.n; });
      var tile = h('section', { class: 'sw-t sw-t-white sw-trend', 'aria-labelledby': 'sw-trend-h' },
        h('h2', { class: 'sw-label', id: 'sw-trend-h' }, 'Right first time, ' + (unit === 'week' ? 'week by week' : 'day by day')),
        withData.length ? wrap : h('p', { class: 'sw-note' }, 'No answers in this time yet.'), said,
        withData.length ? h('details', { class: 'sw-table' }, h('summary', null, 'Show the numbers'),
          h('table', null, h('thead', null, h('tr', null, h('th', { scope: 'col' }, unit === 'week' ? 'Week of' : 'Day'), h('th', { scope: 'col' }, 'Answers'), h('th', { scope: 'col' }, 'Right first time'))),
            h('tbody', null, m.series.slice().reverse().filter(function (b) { return b.n; }).map(function (b) {
              return h('tr', null, h('th', { scope: 'row' }, when(b)), h('td', null, String(b.n)), h('td', null, pct(b.rate)));
            })))) : null);
      if (withData.length) {
        redrawTrend = function () { plot(wrap, m.series, said); };
        requestAnimationFrame(function () { if (wrap.isConnected) redrawTrend(); });
      } else redrawTrend = function () {};
      return tile;
    }
    function when(b) {
      var d = new Date(b.start - 4 * 3600000);
      return b.unit === 'week' ? d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
    }
    function plot(wrap, series, said) {
      U.clear(wrap);
      var W = Math.max(240, Math.round(wrap.getBoundingClientRect().width) || 300), H = 176;
      var L = 40, R = 40, T = 14, B = 30, pw = W - L - R, ph = H - T - B, n = series.length;
      function x(i) { return L + (n > 1 ? i * pw / (n - 1) : pw / 2); }
      function y(r) { return T + (1 - r) * ph; }
      var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, class: 'sw-svg', 'aria-hidden': 'true' });
      [0, 0.5, 1].forEach(function (g) {
        svg.appendChild(S('line', { x1: L, x2: W - R, y1: y(g), y2: y(g), class: 'sw-grid' }));
        svg.appendChild(S('text', { x: L - 8, y: y(g) + 4, class: 'sw-axis', 'text-anchor': 'end' }, g === 0 ? '0' : Math.round(g * 100) + '%'));
      });
      // The line, broken where a day or week has no answers, over a faint wash.
      var segs = [], cur = [];
      series.forEach(function (b, i) { if (b.n) cur.push([x(i), y(b.rate)]); else if (cur.length) { segs.push(cur); cur = []; } });
      if (cur.length) segs.push(cur);
      segs.forEach(function (sg) {
        if (sg.length > 1) {
          svg.appendChild(S('path', { d: 'M' + sg.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L') + ' L' + sg[sg.length - 1][0] + ' ' + y(0) + ' L' + sg[0][0] + ' ' + y(0) + ' Z', class: 'sw-wash' }));
          svg.appendChild(S('path', { d: 'M' + sg.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'), class: 'sw-line' }));
        }
      });
      var few = n <= 14, lastI = -1;
      series.forEach(function (b, i) { if (b.n) lastI = i; });
      series.forEach(function (b, i) { if (b.n && (few || i === lastI)) svg.appendChild(S('circle', { cx: x(i), cy: y(b.rate), r: 4, class: 'sw-dot' })); });
      if (lastI >= 0) svg.appendChild(S('text', { x: x(lastI) + 9, y: y(series[lastI].rate) + 4, class: 'sw-end' }, pct(series[lastI].rate)));
      // x labels: the first and the last, and the middle where there is room.
      var ticks = n > 2 && pw > 300 ? [0, Math.floor((n - 1) / 2), n - 1] : n > 1 ? [0, n - 1] : [0];
      ticks.forEach(function (i, k) {
        svg.appendChild(S('text', { x: x(i), y: H - 8, class: 'sw-axis', 'text-anchor': n === 1 ? 'middle' : k === 0 ? 'start' : k === ticks.length - 1 ? 'end' : 'middle' }, when(series[i])));
      });
      var cross = S('line', { y1: T, y2: y(0), class: 'sw-cross', visibility: 'hidden' });
      var hot = S('circle', { r: 5, class: 'sw-dot is-hot', visibility: 'hidden' });
      svg.appendChild(cross);
      svg.appendChild(hot);
      var box = h('div', { class: 'sw-plot-tip', hidden: true });
      wrap.appendChild(svg);
      wrap.appendChild(box);
      var at = -1;
      function show(i) {
        if (i < 0 || i >= n) return;
        at = i;
        var b = series[i];
        cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('visibility', 'visible');
        if (b.n) { hot.setAttribute('cx', x(i)); hot.setAttribute('cy', y(b.rate)); hot.setAttribute('visibility', 'visible'); } else hot.setAttribute('visibility', 'hidden');
        U.clear(box);
        box.appendChild(h('strong', null, b.n ? pct(b.rate) : 'No answers'));
        box.appendChild(h('span', null, b.n ? 'right first time, of ' + plural(b.n, 'answer') : ''));
        box.appendChild(h('span', { class: 'sw-plot-when' }, (b.unit === 'week' ? 'Week of ' : '') + when(b)));
        box.hidden = false;
        var bw = box.offsetWidth || 150;
        box.style.left = Math.max(0, Math.min(W - bw, x(i) - bw / 2)) + 'px';
        said.textContent = (b.unit === 'week' ? 'Week of ' : '') + when(b) + ': ' + (b.n ? pct(b.rate) + ' right first time, of ' + plural(b.n, 'answer') : 'no answers');
      }
      function hide() { at = -1; cross.setAttribute('visibility', 'hidden'); hot.setAttribute('visibility', 'hidden'); box.hidden = true; }
      function nearest(ev) {
        var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * (W / (r.width || W));
        return n > 1 ? Math.max(0, Math.min(n - 1, Math.round((px - L) / (pw / (n - 1))))) : 0;
      }
      wrap.addEventListener('pointermove', function (ev) { show(nearest(ev)); });
      wrap.addEventListener('pointerdown', function (ev) { show(nearest(ev)); });
      wrap.addEventListener('pointerleave', function (ev) { if (ev.pointerType === 'mouse') hide(); });
      // The keyboard's way in: the arrows move along the days or weeks.
      wrap.setAttribute('tabindex', '0');
      wrap.setAttribute('role', 'group');
      wrap.setAttribute('aria-label', 'Right first time over time. Use the arrow keys to go along it, or open Show the numbers.');
      wrap.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft' || ev.key === 'Home' || ev.key === 'End') {
          ev.preventDefault();
          var i = ev.key === 'Home' ? 0 : ev.key === 'End' ? n - 1 : at < 0 ? lastI : at + (ev.key === 'ArrowRight' ? 1 : -1);
          show(Math.max(0, Math.min(n - 1, i)));
        } else if (ev.key === 'Escape') hide();
      });
      wrap.addEventListener('blur', hide);
    }

    // ---------- Questions you miss most ----------
    function missedTile(m) {
      if (!m.missed.length) return null;
      var multi = st.course === 'all' && m.courses.length > 1;
      return h('section', { class: 'sw-t sw-t-white sw-missed', 'aria-labelledby': 'sw-missed-h' },
        h('h2', { class: 'sw-label is-red', id: 'sw-missed-h' }, 'Questions you miss most'),
        h('ol', { class: 'sw-subs' }, m.missed.slice(0, 6).map(function (s) {
          var a = s.area, href = subHref(s, a);
          return h('li', { class: 'sw-sub-row' },
            h('div', { class: 'sw-sub-text' },
              words(h('p', { class: 'sw-sub-title' }), s.title, false),
              s.kind === 'skill' && s.example ? words(h('p', { class: 'sw-sub-detail' }, 'Last missed: '), s.example, true) : s.detail ? words(h('p', { class: 'sw-sub-detail' }), s.detail, false) : null,
              h('p', { class: 'sw-sub-where' }, (a.num ? 'Lesson ' + a.num + ': ' : '') + a.title + (multi ? ' · ' + a.courseTitle : '')),
              h('p', { class: 'sw-sub-count is-red' }, 'Missed first time ' + s.wrong + ' of ' + plural(s.n, 'time') + ' · last ' + U.when(s.lastWrongAt))),
            href ? h('a', { class: 'sw-sub-go', href: href }, subLink(s), U.icon('arrow')) : null);
        })));
    }

    // ---------- Nearly there, Strongest ----------
    function nearTile(m) {
      if (!m.near.length && !m.slips) return null;
      return h('section', { class: 'sw-t sw-t-grey', 'aria-labelledby': 'sw-near-h' },
        h('h2', { class: 'sw-label', id: 'sw-near-h' }, 'Nearly there'),
        h('ul', { class: 'sw-near' }, m.near.map(function (x) { return h('li', null, h('span', null, x.label), h('strong', null, '×' + x.n)); })
          .concat(m.slips ? [h('li', null, h('span', null, 'A usual slip the lesson warns about'), h('strong', null, '×' + m.slips))] : [])),
        h('p', { class: 'sw-note' }, m.near.length ? 'The right amount not yet finished is said, and costs no go.' : 'Named slips cost a go.'));
    }
    function strongTile(m) {
      var top = m.strong.slice().sort(function (p, q) { return q.rate - p.rate || q.n - p.n; }).slice(0, 3);
      if (!top.length) return null;
      return h('section', { class: 'sw-t sw-t-white', 'aria-labelledby': 'sw-strong-h' },
        h('h2', { class: 'sw-label', id: 'sw-strong-h' }, 'Strongest'),
        h('ul', { class: 'sw-near' }, top.map(function (a) { return h('li', null, h('span', null, a.title), h('strong', null, pct(a.rate))); })),
        m.better.length ? h('p', { class: 'sw-change' }, 'Getting better at ' + m.better[0].title + ': up ' + plural(m.better[0].change.points, 'point') + '.') : null);
    }

    // ---------- empty states, rules ----------
    function empty() {
      var me = (st.topics || []).filter(function (t) { return t && t.drillSet; })[0];
      var links = [];
      if (me && U.generator) links.push(h('a', { class: 'btn', href: U.generator.href(null, null, me.drillSet) }, 'Fresh problems: ' + me.title));
      if (U.generator) links.push(h('a', { class: 'btn secondary', href: U.generator.href() }, 'Problem generator'));
      return h('section', { class: 'sw-t sw-t-white sw-empty' },
        h('div', { class: 'sw-empty-art', 'aria-hidden': 'true' }, ['is-first', 'is-first', 'is-missed', 'is-first', 'is-later', 'is-first', 'is-first', 'is-missed', 'is-first', 'is-first', 'is-later', 'is-first'].map(function (c) { return h('i', { class: 'sw-c is-ghost ' + c }); })),
        h('h2', null, 'Nothing counted yet'),
        h('p', null, 'Answer a few questions in a lesson, a problem set or the problem generator. Each one lands here as you go, and your strong areas and weak spots show up after five answers in an area.'),
        links.length ? h('div', { class: 'sw-detail-go' }, links) : null);
    }
    function noneHere(m) {
      return h('section', { class: 'sw-t sw-t-white sw-empty' },
        h('h2', null, m.course !== 'all' ? 'No answers from this course ' + (m.range === 'all' ? 'yet' : 'in this time') : 'No answers in this time'),
        h('p', null, m.range !== 'all' ? 'Choose All time to see every answer you have given.' : 'Answer a question in this course and it shows up here.'),
        h('div', { class: 'sw-detail-go' }, h('button', { class: 'btn secondary small', type: 'button', on: { click: function () { st.range = 'all'; st.course = 'all'; remember({ range: 'all' }); draw(false); } } }, 'Show everything')));
    }
    function howTile() {
      var A = U.answers;
      return h('details', { class: 'sw-t sw-t-grey sw-how' },
        h('summary', null, 'How this works'),
        h('ul', null,
          h('li', null, 'Counted: typed answers in lessons, problem sets, mixed problems, the problem generator and quick checks, from 7 December 2026. Choices you tap inside a lesson are not counted yet.'),
          h('li', null, 'An area is a lesson of a course. Problems from the generator count towards the lesson they practise; the generator\'s other topics are areas of their own.'),
          h('li', null, 'An area\'s score is how many of its last ' + A.RECENT + ' answers were right first time, so it moves as you improve. Strong is ' + Math.round(A.STRONG * 100) + '% or more, Getting there ' + Math.round(A.THERE * 100) + '% to ' + (Math.round(A.STRONG * 100) - 1) + '%, Needs work under ' + Math.round(A.THERE * 100) + '%. With fewer than ' + A.FEW + ' answers it is too early to tell.'),
          h('li', null, 'Right in the end includes a second go. A question left after a wrong go counts as missed.'),
          h('li', null, 'Every figure here is worked out from your own answers. Nothing is estimated.')));
    }

    // ---------- the strip's tooltip (pointer only; the row's words carry the same) ----------
    function showTip(cell, line, q, gen) {
      U.clear(tip);
      tip.appendChild(h('strong', null, line));
      if (q) words(tip.appendChild(h('span')), q, gen);
      tip.hidden = false;
      var r = cell.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2)) + 'px';
      tip.style.top = Math.max(8, r.top - th - 8) + 'px';
    }
    function hideTip() { tip.hidden = true; }
    function away(ev) { if (!(ev.target && ev.target.classList && ev.target.classList.contains('sw-c'))) hideTip(); }
    window.addEventListener('scroll', hideTip, { passive: true });
    document.addEventListener('pointerdown', away, true);
    st.stops.push(function () { window.removeEventListener('scroll', hideTip); document.removeEventListener('pointerdown', away, true); });

    return function () { st.stops.splice(0).forEach(function (f) { try { f(); } catch (e) { /* gone */ } }); };
  }

  U.strengths = { href: function (tid) { return '#/strengths' + (tid ? '?topic=' + encodeURIComponent(tid) : ''); } };
  U.routes.add('#/strengths', screen, { tab: 'today', title: 'Strengths and weak spots', screen: 'strengths' });
})();
