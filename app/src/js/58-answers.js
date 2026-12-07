// The answer log (Dan, 7 Dec: "Across my entire course track which questions I get wrong from which
// categories and how often"). Every answer he gives is kept as one small record, and the
// Strengths and weak spots page (79-strengths.js) is drawn from them. Where answers come from:
//   lesson    a typed answer inside a ready-made steps lesson (the kit's K.answer posts 'answer';
//             U.sandbox.mount's onAnswer; 50-lesson.js passes U.answers.frame's handler)
//   problem   a lesson's problem set (54-problems.js)        mix    mixed problems (54-problems.js)
//   gen       the problem generator (57-generator.js)       check  a lesson's quick check (50-lesson.js)
//   card      a puzzle or check card in review (60-today.js)
// A record is written at the first counted go and written again (same key) as the question goes on,
// so a question left after a wrong go still counts as missed. Choices and drags inside a lesson's
// frame are the lesson's own and are not seen here (only K.answer reports itself).
//
// Stored at data/users/{uid}/profile/answers/{studyDay}-{0..3} (six hours each from 4 am) as {day, items:
// {key: record}} (U.store.answers):
//   { at, src, tid?, iid?, set?, grp?, skill?, lv?, qid?, step?, q?, qx?,
//     first: bool (right at the first go), ok: true | false | null (right in the end; null: left
//     unfinished after a wrong go), tries, shown?: true (the answer was shown), slip?: true (a wrong
//     answer the lesson names as a usual slip), near?: {lowest|form|prefix|decimal: n} (right amount,
//     not finished: said and not counted as a go), fresh?: true (a problem with new numbers) }
// Text shown from a record (q, qx) is the app's own or the lesson's stored content (a guide page's
// name and task, a card's question, the generator's problem): never words a frame sent.
//
//   U.answers.begin(base) -> {go(ok, {final}), shown(), near(kind), slip(), rec}
//   U.answers.cardHooks(base) -> {onAnswer, onNear}   for U.cards.render's opts
//   U.answers.frame({tid, iid}) -> onAnswer({id, state, slip, step, title}) for U.sandbox.mount
//   U.answers.records(dayDocs) -> [record]   flat, oldest first        U.answers.clean(rec) -> rec
//   U.answers.model(records, {topics, sets, range, course, now}) -> the page's figures (pure, below)
(function () {
  'use strict';
  var SRC = { lesson: 'lessons', problem: 'problem sets', mix: 'mixed problems', gen: 'the problem generator', check: 'quick checks', card: 'puzzles' };
  var NEAR = {
    lowest: 'The right amount, not yet in its lowest terms',
    form: 'The right amount, written in another form',
    prefix: 'The right figure with the wrong prefix',
    decimal: 'A decimal where a fraction was asked for',
  };
  var RECENT = 20, FEW = 5, STRONG = 0.8, THERE = 0.6;

  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function str(v, n) { var s = typeof v === 'string' ? v : v == null ? '' : String(v); s = s.replace(/\s+/g, ' ').trim(); return n && s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; }
  function int(v, lo, hi) { var n = Math.round(Number(v)); return isFinite(n) ? Math.min(hi, Math.max(lo, n)) : lo; }
  function idOk(v) { return typeof v === 'string' && /^[A-Za-z0-9_.:-]{1,80}$/.test(v) ? v : null; }

  function clean(r) {
    r = isObj(r) ? r : {};
    var o = { at: str(r.at, 40) || (U.now ? U.now() : ''), src: SRC[r.src] ? r.src : 'other', first: r.first === true,
      ok: r.ok === true ? true : r.ok === false ? false : null, tries: int(r.tries, 0, 99) };
    ['tid', 'iid', 'set', 'grp', 'skill', 'qid'].forEach(function (k) { var v = idOk(r[k]); if (v) o[k] = v; });
    if (r.lv != null) o.lv = int(r.lv, 1, 3);
    if (r.step != null && isFinite(Number(r.step))) o.step = int(r.step, 0, 999);
    var q = str(r.q, 120), qx = str(r.qx, 160);
    if (q) o.q = q;
    if (qx) o.qx = qx;
    if (r.shown === true) o.shown = true;
    if (r.slip === true) o.slip = true;
    if (r.fresh === true) o.fresh = true;
    if (isObj(r.near)) {
      var nr = {};
      Object.keys(NEAR).forEach(function (k) { var n = int(r.near[k], 0, 99); if (n) nr[k] = n; });
      if (Object.keys(nr).length) o.near = nr;
    }
    return o;
  }

  // ---------- recording ----------
  // The doc a record goes in: its study day and which six hours of it (0-3, from 4 am), so even a
  // long day of practice never fills one doc past the db's 256 KiB.
  function docId(d) {
    var h = (d.getHours() + 20) % 24;   // hours since 4 am
    return U.studyDay(d) + '-' + Math.floor(h / 6);
  }
  // One question's record: written at its first counted go, then again as it goes on.
  function begin(base) {
    var rec = Object.assign({}, base || {}, { at: U.now(), tries: 0, first: null, ok: null });
    var key = U.key(), doc = docId(new Date()), saved = false;
    function save() {
      if (rec.first === null) return;
      saved = true;
      var c = clean(rec);
      U.emit('answer', c);
      if (U.store && U.store.answers) Promise.resolve(U.store.answers.put(doc, key, c)).catch(function (e) { console.warn('answer not saved', e); });
    }
    return {
      rec: rec,
      // ok: this go was right. final: no more goes (a wrong final go means it was missed).
      go: function (ok, o) {
        rec.tries++;
        if (rec.first === null) rec.first = !!ok;
        if (ok) rec.ok = true;
        else if (o && o.final && rec.ok !== true) rec.ok = false;
        save();
      },
      shown: function () {
        if (rec.first === null) rec.first = false;
        if (rec.ok !== true || !rec.tries) rec.ok = false;
        rec.shown = true;
        save();
      },
      // Said and not a go (lowest terms, another form, a prefix): kept with the record.
      near: function (kind) {
        if (!NEAR[kind]) return;
        rec.near = rec.near || {};
        rec.near[kind] = (rec.near[kind] || 0) + 1;
        if (saved) save();
      },
      slip: function () { rec.slip = true; },
    };
  }

  // A card's hooks (41-cards.js opts.onAnswer, opts.onNear), its record begun at the first go.
  function cardHooks(base) {
    var h = null;
    function get() { return h || (h = begin(base)); }
    return {
      onAnswer: function (a) { if (a) get().go(a.correct === true, { final: a.final === true }); },
      onNear: function (kind) { get().near(kind); },
    };
  }

  // A steps lesson's typed answers, from its frame. Only the answer's id, its state, a slip flag
  // and the screen's number are kept from the message; the screen's title is used only to find the
  // guide page of the same name (its own name and task are what is kept and shown).
  function norm(s) { return str(s).toLowerCase(); }
  var guides = {};
  function guideIndex(tid, iid) {
    var k = tid + '/' + iid;
    if (!guides[k]) {
      guides[k] = U.store && U.store.guide ? Promise.resolve(U.store.guide.get(tid, iid)).then(function (g) {
        var ix = {};
        (g && Array.isArray(g.pages) ? g.pages : []).forEach(function (p) {
          if (p && p.kind === 'example' && p.name && !ix[norm(p.name)]) ix[norm(p.name)] = { name: str(p.name, 120), task: str(U.plain ? U.plain(p.task || '') : p.task, 160) };
        });
        return ix;
      }, function () { delete guides[k]; return {}; }) : Promise.resolve({});
    }
    return guides[k];
  }
  function frame(ctx) {
    var by = {};
    return function (m) {
      if (!m || !idOk(ctx.tid) || !idOk(ctx.iid)) return;
      var id = idOk(m.id);
      if (!id || ['right', 'wrong', 'shown'].indexOf(m.state) < 0) return;
      var q = by[id];
      if (!q) {
        var h = begin({ src: 'lesson', tid: ctx.tid, iid: ctx.iid, qid: id, step: m.step });
        q = by[id] = { h: h, chain: guideIndex(ctx.tid, ctx.iid).then(function (ix) {
          var p = m.title ? ix[norm(m.title)] : null;
          if (p) { h.rec.q = p.name; h.rec.qx = p.task; }
        }) };
      }
      q.chain = q.chain.then(function () {
        if (m.state === 'right') q.h.go(true, { final: true });
        else if (m.state === 'wrong') { if (m.slip) q.h.slip(); q.h.go(false); }
        else q.h.shown();
      });
    };
  }

  // ---------- reading ----------
  function records(docs) {
    var out = [];
    (docs || []).forEach(function (d) {
      var items = d && isObj(d.items) ? d.items : {};
      Object.keys(items).forEach(function (k) { if (isObj(items[k])) { var r = clean(items[k]); r.key = k; out.push(r); } });
    });
    return out.sort(function (a, b) { return a.at < b.at ? -1 : a.at > b.at ? 1 : a.key < b.key ? -1 : 1; });
  }

  // ---------- the figures (pure) ----------
  // ctx: topics [topic docs with id/__id, title, ideas, drillSet, readyMade], sets (U.drill.sets),
  // range 'all' | '7' | '30' (days), course 'all' | a course key (an area's `course`), now (ms).
  // An area is a lesson of a course (its own answers, its problem set's, and the generator's in the
  // course's own set, whose topics run in lesson order), or a topic of the generator not tied to a
  // course. Its score is right first time over its last 20 answers in the time shown.
  function cx(ctx) {
    var c = { topic: {}, bySet: {}, set: {}, skill: {} };
    (ctx.topics || []).forEach(function (t) {
      if (!t) return;
      var id = t.id || t.__id;
      if (!id) return;
      c.topic[id] = t;
      if (t.drillSet) c.bySet[t.drillSet] = t;
    });
    (ctx.sets || []).forEach(function (s) {
      c.set[s.id] = s;
      (s.groups || []).forEach(function (g) { (g.skills || []).forEach(function (k) { if (!c.skill[k.id]) c.skill[k.id] = k; }); });
    });
    return c;
  }
  function lessonArea(c, tid, iid) {
    var t = c.topic[tid], ideas = t && Array.isArray(t.ideas) ? t.ideas : [], k = -1;
    ideas.forEach(function (x, i) { if (x && x.id === iid) k = i; });
    return { key: 'c|' + tid + '|' + iid, course: 'c|' + tid, courseTitle: t ? str(t.title) || 'A course' : 'A course you no longer have',
      title: k >= 0 ? str(ideas[k].title) || 'Lesson ' + (k + 1) : 'A lesson', num: k >= 0 ? k + 1 : null, tid: tid, iid: iid, ready: !!(t && t.readyMade), gone: !t };
  }
  function setTitle(s, id) { return s ? (id === 'all' ? 'Problem generator' : 'Problem generator · ' + s.title) : 'Problem generator'; }
  function areaOf(r, c) {
    if (r.tid && r.iid) return lessonArea(c, r.tid, r.iid);
    if (r.src === 'gen' && r.set && r.grp) {
      var s = c.set[r.set], groups = s ? s.groups || [] : [], gi = -1;
      groups.forEach(function (g, i) { if (g.id === r.grp) gi = i; });
      var t = c.bySet[r.set];
      if (t && gi >= 0 && Array.isArray(t.ideas) && t.ideas.length === groups.length && t.ideas[gi]) {
        var a = lessonArea(c, t.id || t.__id, t.ideas[gi].id);
        a.set = r.set; a.grp = r.grp;
        return a;
      }
      return { key: 'g|' + r.set + '|' + r.grp, course: 'g|' + r.set, courseTitle: setTitle(s, r.set),
        title: gi >= 0 ? str(groups[gi].title).replace(/^\d+\s+/, '') : 'A topic', num: null, set: r.set, grp: r.grp };
    }
    return { key: 'x|other', course: 'x|other', courseTitle: 'Other', title: 'Other answers', num: null };
  }
  // A question within its area: a generator skill, or one question of a lesson, set or check.
  function subOf(r, c) {
    if (r.src === 'gen' && r.skill) {
      var sk = c.skill[r.skill];
      return { key: 's|' + r.skill, title: sk ? str(sk.name) : 'A problem generator skill', skill: r.skill, set: r.set, kind: 'skill' };
    }
    var base = (r.qid || '').replace(/-n$/, '');
    var kind = r.src === 'problem' || r.src === 'mix' ? 'problem' : r.src;
    var title = r.q || (r.src === 'lesson' ? (r.step != null ? 'The question on screen ' + (r.step + 1) : 'A question in the lesson') : 'A question');
    return { key: 'q|' + kind + '|' + (base || r.q || r.key), title: title, detail: r.qx || '', kind: kind, tid: r.tid, iid: r.iid };
  }
  function bandOf(rate, n) { return n < FEW || rate == null ? 'few' : rate >= STRONG ? 'strong' : rate >= THERE ? 'there' : 'work'; }
  var BAND_ORDER = { work: 0, there: 1, strong: 2, few: 3 };
  function dayMs(iso) { var t = Date.parse(iso); return isFinite(t) ? t : 0; }
  function startOfDay(ms) { var d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function weekStart(ms) { var d = new Date(startOfDay(ms)); var wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return d.getTime(); }
  function addDays(ms, n) { var d = new Date(ms); d.setDate(d.getDate() + n); return d.getTime(); }
  function rateOf(list) { return list.length ? list.filter(function (r) { return r.first; }).length / list.length : null; }

  function model(all, ctx) {
    ctx = ctx || {};
    var c = cx(ctx), now = ctx.now || Date.now(), range = ctx.range === '7' || ctx.range === '30' ? ctx.range : 'all';
    var days = range === 'all' ? 0 : Number(range);
    // A study day turns over at 4 am, as everywhere else in the app.
    var today = startOfDay(now - 4 * 3600000);
    var from = days ? addDays(today, -(days - 1)) + 4 * 3600000 : -Infinity;
    var prevFrom = days ? addDays(today, -(2 * days - 1)) + 4 * 3600000 : -Infinity;
    var tagged = (all || []).map(function (r) { return { r: r, a: areaOf(r, c), t: dayMs(r.at) }; });
    var courses = {};
    tagged.forEach(function (x) {
      if (x.t < from) return;
      var k = x.a.course;
      if (!courses[k]) courses[k] = { id: k, title: x.a.courseTitle, n: 0 };
      courses[k].n++;
    });
    var course = ctx.course && ctx.course !== 'all' ? ctx.course : 'all';
    var mine = tagged.filter(function (x) { return course === 'all' || x.a.course === course; });
    var inRange = mine.filter(function (x) { return x.t >= from; });
    var prev = days ? mine.filter(function (x) { return x.t >= prevFrom && x.t < from; }) : [];
    var recs = inRange.map(function (x) { return x.r; });

    // Areas.
    var areas = {}, order = [];
    inRange.forEach(function (x) {
      var a = areas[x.a.key];
      if (!a) { a = areas[x.a.key] = Object.assign({ list: [], subs: {} }, x.a); order.push(a); }
      if (x.a.set && !a.set) { a.set = x.a.set; a.grp = x.a.grp; }
      a.list.push(x.r);
      var s = subOf(x.r, c), sub = a.subs[s.key];
      if (!sub) sub = a.subs[s.key] = Object.assign({ n: 0, wrong: 0, missed: 0, lastAt: '', lastWrongAt: '', lv: null }, s);
      sub.n++;
      if (!x.r.first) { sub.wrong++; sub.lastWrongAt = x.r.at; if (x.r.src === 'gen' && x.r.q) sub.example = x.r.q; }
      if (x.r.ok !== true) sub.missed++;
      sub.lastAt = x.r.at;
      if (x.r.lv) sub.lv = x.r.lv;
      if (!sub.detail && s.detail) sub.detail = s.detail;
    });
    var list = order.map(function (a) {
      var recent = a.list.slice(-RECENT), rate = rateOf(recent);
      var subs = Object.keys(a.subs).map(function (k) { return a.subs[k]; })
        .sort(function (p, q) { return q.wrong - p.wrong || (q.wrong / q.n) - (p.wrong / p.n) || (q.lastAt < p.lastAt ? -1 : 1); });
      // Getting better: the first half of its answers here against the second, each at least 5.
      var change = null;
      if (a.list.length >= 2 * FEW) {
        var half = Math.floor(a.list.length / 2), r1 = rateOf(a.list.slice(0, half)), r2 = rateOf(a.list.slice(half));
        change = { from: r1, to: r2, points: Math.round((r2 - r1) * 100) };
      }
      return {
        key: a.key, course: a.course, courseTitle: a.courseTitle, title: a.title, num: a.num, tid: a.tid, iid: a.iid, set: a.set, grp: a.grp, ready: a.ready, gone: a.gone,
        n: a.list.length, recent: recent, rate: recent.length >= FEW ? rate : null, firstRecent: recent.filter(function (r) { return r.first; }).length,
        missed: recent.filter(function (r) { return r.ok !== true; }).length, band: bandOf(rate, recent.length),
        lastAt: a.list[a.list.length - 1].at, subs: subs, change: change, slips: a.list.filter(function (r) { return r.slip; }).length,
      };
    });
    list.sort(function (p, q) {
      return BAND_ORDER[p.band] - BAND_ORDER[q.band] || (p.rate == null ? 0 : p.rate) - (q.rate == null ? 0 : q.rate) || q.missed - p.missed || q.n - p.n || (p.title < q.title ? -1 : 1);
    });

    // Over time: days for a week or a month, weeks for all time (at most the last 26).
    var series = [];
    if (days) {
      for (var i = days - 1; i >= 0; i--) {
        var s0 = addDays(today, -i) + 4 * 3600000;
        series.push({ start: s0, end: addDays(s0, 1), unit: 'day' });
      }
    } else if (inRange.length) {
      var w0 = weekStart(Math.min.apply(null, inRange.map(function (x) { return x.t; })) - 4 * 3600000), w1 = weekStart(today);
      var weeks = [];
      for (var w = w0; w <= w1; w = addDays(w, 7)) weeks.push(w);
      weeks.slice(-26).forEach(function (wk) { series.push({ start: wk + 4 * 3600000, end: addDays(wk, 7) + 4 * 3600000, unit: 'week' }); });
    }
    series.forEach(function (b) {
      var inB = inRange.filter(function (x) { return x.t >= b.start && x.t < b.end; }).map(function (x) { return x.r; });
      b.n = inB.length;
      b.first = inB.filter(function (r) { return r.first; }).length;
      b.rate = inB.length ? b.first / inB.length : null;
    });

    // The questions he gets wrong most, across every area shown.
    var missedQs = [];
    list.forEach(function (a) { a.subs.forEach(function (s) { if (s.wrong) missedQs.push(Object.assign({ area: a }, s)); }); });
    missedQs.sort(function (p, q) { return q.wrong - p.wrong || (q.wrong / q.n) - (p.wrong / p.n) || (q.lastWrongAt < p.lastWrongAt ? -1 : 1); });

    var near = {};
    recs.forEach(function (r) { if (r.near) Object.keys(r.near).forEach(function (k) { near[k] = (near[k] || 0) + r.near[k]; }); });
    var bySrc = {};
    recs.forEach(function (r) { bySrc[r.src] = (bySrc[r.src] || 0) + 1; });
    var studyDays = {};
    recs.forEach(function (r) { studyDays[U.studyDay ? U.studyDay(r.at) : String(r.at).slice(0, 10)] = true; });
    var counted = list.filter(function (a) { return a.band !== 'few'; });
    var better = list.filter(function (a) { return a.change && a.change.points >= 15; }).sort(function (p, q) { return q.change.points - p.change.points; });
    var first = recs.filter(function (r) { return r.first; }).length, ok = recs.filter(function (r) { return r.ok === true; }).length;
    var prevRecs = prev.map(function (x) { return x.r; });
    var week = days ? null : (function () {
      var w = mine.filter(function (x) { return x.t >= addDays(today, -6) + 4 * 3600000; }).map(function (x) { return x.r; });
      return w.length ? { total: w.length, rate: rateOf(w) } : null;
    })();
    return {
      range: range, course: course, total: recs.length, first: first, ok: ok,
      rate: recs.length ? first / recs.length : null, okRate: recs.length ? ok / recs.length : null,
      prev: days && prevRecs.length ? { total: prevRecs.length, rate: rateOf(prevRecs) } : null,
      week: week, days: Object.keys(studyDays).length,
      areas: list, series: series, missed: missedQs.slice(0, 8),
      near: Object.keys(near).map(function (k) { return { kind: k, label: NEAR[k], n: near[k] }; }).sort(function (p, q) { return q.n - p.n; }),
      slips: recs.filter(function (r) { return r.slip; }).length,
      work: counted.filter(function (a) { return a.band === 'work'; }), strong: counted.filter(function (a) { return a.band === 'strong'; }),
      better: better, next: counted.filter(function (a) { return a.band === 'work' || a.band === 'there'; })[0] || null,
      courses: Object.keys(courses).map(function (k) { return courses[k]; }).sort(function (p, q) { return q.n - p.n || (p.title < q.title ? -1 : 1); }),
      bySrc: bySrc, everything: (all || []).length,
    };
  }

  U.answers = { docId: docId, begin: begin, cardHooks: cardHooks, frame: frame, records: records, clean: clean, model: model, areaOf: function (r, ctx) { return areaOf(r, cx(ctx || {})); },
    SRC: SRC, NEAR: NEAR, RECENT: RECENT, FEW: FEW, STRONG: STRONG, THERE: THERE };
})();
