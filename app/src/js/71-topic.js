// Topic page (#/t/:tid): the plan for one topic, live from the db. While Claude plans it shows
// the question and gentle waiting lines; if planning failed it says why and offers Retry; once
// ready it shows the hook, the idea "in one breath", an optional warm-up (never locks anything),
// the path of ideas, the research Sources, Ask Claude, how he is learning it (topic.mode: "Teach
// and test me" or "Just teach me", which he can switch for the ideas still to come) with what he
// told Claude when he started it (topic.intake), the "Keep a dossier" option (75-dossier.js)
// and Delete (which asks whether to keep the dossier). The plan is written before any research and
// never checked against it, so "in one breath", the hook and the warm-up's
// answers say they are Claude's overview, and Sources says only what research found (each
// lesson says whether it drew on it), and that lessons were checked against it only as far as
// their docs say so (doc.verified, 31-generate.js). A lesson opens only when it is whole, so the header says
// whether the next idea's lesson is being prepared or ready, and the path marks any idea this
// page is preparing. Every state has its own h1 and title (a missing topic, one that could not be
// loaded; while the store is reconnecting it says so calmly instead); a live watch that stops once
// the page has loaded is said until its next snapshot: reconnecting, in a pill that floats under
// the top bar; stopped for good, above the page with Try again.
// Contract: docs/ARCHITECTURE.md sections 4 (topics, progress, research) and 9.
(function () {
  'use strict';
  var V = U.views;

  var WAITING = [
    'Finding the few ideas that matter most…',
    'Putting them in an order where each one builds on the last…',
    'Looking for something you can play with in every idea…',
    'Checking what you might already know from other topics…',
    'Writing a first question to get you thinking…',
  ];

  U.routes.add('#/t/:tid', function (params, ctx) {
    var tid = params.tid;
    var topic = null, loaded = false, failure = null, progress = { ideas: {} }, deleting = false;
    var ui = { reveal: null, pick: null, line: 0, retrying: false, researching: false, scrolled: false, slow: false, focus: null, mode: null, lib: false,
      back: null, backAsked: false,   // a ready-made course's folder ({href, label}), read once from its shelf
      picFor: null, pic: null,        // the current lesson's first drawing (its guide doc), read once per lesson
      box: null };                    // this course's puzzles in the box (U.review.box), read once
    var slowTimer = setTimeout(function () { if (!loaded && ctx.alive()) { ui.slow = true; schedule(); } }, 8000);
    var lib = { key: null, groups: null, checked: null, seq: 0 };
    var dossier = null;   // the course's dossier index (75-dossier.js), for the option's link
    var avail = null;
    // A watch that stopped after the page loaded (its error), cleared by its next snapshot.
    var live = { topic: null, progress: null };
    var connBox = U.h('div', { class: 'tp-conn' });
    var root = U.h('div', { class: 'tp' });
    ctx.view.appendChild(root);
    root.appendChild(loadingView());

    var frame = 0;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(function () { frame = 0; if (ctx.alive() && !deleting) render(); });
    }

    var stops = [
      U.store.topic.watch(tid, function (t) {
        topic = t; loaded = true; failure = null; live.topic = null;
        if (t && ui.mode && V.modeOf(t) === ui.mode) ui.mode = null;   // the switch has landed
        if (t) U.setTitle(t.title || V.asTitle(t.query));
        if (t && t.status === 'ready') loadLibrary();
        schedule();
      }, function (e, info) {
        // Once loaded, the page keeps what it shows; after the quick tries it says the watch has
        // stopped (parked: reconnecting by itself; or ended), above the page (V.liveError).
        if (loaded) { if (!info.retrying) { live.topic = e; schedule(); } return; }
        // Not loaded yet: reconnecting (the quick tries, or parked: it loads by itself) is calm;
        // only a refusal is "could not be loaded".
        failure = { e: e, retrying: V.reconnecting(e, info) };
        schedule();
      }),
      U.store.progress.watch(tid, function (p) { progress = p || { ideas: {} }; live.progress = null; schedule(); }, function (e, info) {
        if (!info.retrying) { live.progress = e; schedule(); }
      }),
    ];
    if (U.dossier) stops.push(U.store.dossier.watch(tid, function (d) { dossier = d; schedule(); }, function () { /* the option still works without its link */ }));
    // The next idea's lesson (its doc), and this page's own work on any lesson of this topic.
    var lw = V.lessonWatch(schedule);
    // This course's cover picture changing (35-art.js): drawn, being drawn, failed.
    stops.push(U.on('art', function (a) { if (a && a.tid === tid) schedule(); }));
    stops.push(lw.stop, U.on('gen', function (g) {
      if (!g || g.kind !== 'lesson' || g.tid !== tid) return;
      if (g.status === 'ready' && lib.key) loadChecked();
      schedule();
    }));
    U.research.available().then(function (a) { avail = !!a; schedule(); }, function () { avail = false; schedule(); });

    var timer = setInterval(function () {
      var el = root.querySelector('.tp-wait-line');
      if (!el) return;
      ui.line = (ui.line + 1) % WAITING.length;
      el.classList.remove('is-in');
      void el.offsetWidth; // restart the fade
      el.textContent = WAITING[ui.line];
      el.classList.add('is-in');
    }, 3200);
    // A planning topic that nobody is planning any more turns into "Planning stopped" by itself.
    var stuckTimer = null;
    function armStuck() {
      clearTimeout(stuckTimer);
      var ms = V.untilStuck(topic);
      if (ms < Infinity) stuckTimer = setTimeout(function () { if (ctx.alive()) schedule(); }, ms + 500);
    }

    // ---------- rendering ----------
    // Only the parts whose data changed are rebuilt (a progress write elsewhere must not rebuild
    // the whole page under Dan's thumb or a screen reader's cursor); focus stays where it was.
    var shown = { state: null, box: null, slots: {}, h1: null, live: '' };
    function stateOf() {
      if (!loaded) return failure ? 'error' : 'loading';
      if (!topic) return U.rt.savedLate() ? 'late' : 'gone';   // not gone: his saved work has not arrived yet
      if (topic.status === 'planning' && !V.planningStuck(topic)) return 'planning';
      if (topic.status === 'failed' || topic.status === 'planning') return 'failed';
      return 'ready';
    }
    function render() {
      var state = stateOf();
      armStuck();
      var focusIn = !!(document.activeElement && root.contains(document.activeElement));
      var key = focusIn ? document.activeElement.getAttribute('data-key') : null;
      if (state !== shown.state) {
        shown.state = state; shown.slots = {};
        shown.box = U.h('div', { class: state === 'ready' ? 'tp-ready' : state === 'planning' ? 'tp-planning' : state === 'failed' ? 'tp-failed' : 'tp-other' });
        // The ready page has regions: the header (top), the path (main), Ask Claude and the
        // sources (rail) and the footer (end). On a phone they stack in that order; on a laptop
        // main and rail sit side by side (70-views.css).
        shown.regions = { main: shown.box };
        if (state === 'ready') {
          shown.regions = { top: U.h('div', { class: 'tp-top' }), main: U.h('div', { class: 'tp-main' }), rail: U.h('div', { class: 'tp-rail' }), end: U.h('div', { class: 'tp-end' }) };
          U.append(shown.box, [shown.regions.top, U.h('div', { class: 'tp-cols' }, shown.regions.main, shown.regions.rail), shown.regions.end]);
        }
        U.clear(root);
        U.append(root, [connBox, shown.box]);
      }
      var parts = state === 'ready' ? readyParts()
        : state === 'planning' ? planningParts()
        : state === 'failed' ? failedParts()
        : [['only', state + (failure ? String(failure.retrying) : '') + ui.slow, function () {
          if (state === 'loading') return ui.slow ? U.h('div', { class: 'stack' }, V.slowNote('this topic'), loadingView()) : loadingView();
          if (state === 'late') return U.h('div', { class: 'stack' }, V.savedLate('this topic'), loadingView());
          return state === 'gone' ? goneView() : errorView();
        }]];
      var at = {}, used = {};
      parts.forEach(function (p) {
        if (!p) return;
        var name = p[0], sig = p[1], slot = shown.slots[name];
        var where = p[3] && shown.regions[p[3]] ? p[3] : 'main', box = shown.regions[where], i = at[where] || 0;
        if (!slot || slot.sig !== sig) {
          var el = p[2]();
          slot = shown.slots[name] = { sig: sig, el: el };
        }
        used[name] = true;
        if (!slot.el) return;
        var cur = box.children[i];
        if (cur !== slot.el) box.insertBefore(slot.el, cur || null);
        at[where] = i + 1;
      });
      Object.keys(shown.regions).forEach(function (k) {
        var box = shown.regions[k], n = at[k] || 0;
        while (box.children.length > n) box.lastChild.remove();
      });
      Object.keys(shown.slots).forEach(function (n) { if (!used[n]) delete shown.slots[n]; });
      if (key && !(document.activeElement && root.contains(document.activeElement))) {
        var el = root.querySelector('[data-key="' + key + '"]');
        if (el) try { el.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
      // A warm-up step took away the button that had focus: what replaced it takes focus (the next
      // question, the summary, "Try the warm-up questions"), not the page's heading below.
      if (ui.focus) {
        var to = root.querySelector(ui.focus) || root.querySelector('#path-h');
        ui.focus = null;
        if (to && focusLost()) {
          if (!to.hasAttribute('tabindex')) to.setAttribute('tabindex', '-1');
          try { to.focus(); } catch (e) { /* ignore */ }
        }
      }
      liveNote();
      // The heading takes focus when the screen's first one appears (also after U._focusScreen has
      // stopped waiting: a topic slower than 6 s, a missing one, one that could not be loaded), and
      // when what had focus here was taken away (the topic deleted elsewhere, planning finished).
      // Never while Dan's focus is anywhere else.
      var h1 = root.querySelector('h1'), first = !!h1 && !shown.h1;
      shown.h1 = h1;
      if (h1 && (first || focusIn) && focusLost()) {
        if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
        try { h1.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
      if (state === 'ready' && !ui.scrolled) arrived();
    }
    function focusLost() { var a = document.activeElement; return !a || a === document.body || !a.isConnected; }
    // A watch that stopped once the page had loaded: reconnecting by itself, or ended (Try again).
    // The one that needs Dan comes first; cleared when every watch is live again. Reconnecting is a
    // pill that floats under the top bar (is-floating): seen wherever Dan has scrolled, and it takes
    // no room, so nothing moves (WebKit, the iPhone's engine, has no scroll anchoring).
    function liveNote() {
      var e = loaded ? [live.topic, live.progress].filter(Boolean).sort(function (a, b) { return V.parked(a) - V.parked(b); })[0] : null;
      var s = e ? (V.parked(e) ? 'parked' : 'ended ' + (e.code || '')) : '';
      if (s === shown.live) return;
      shown.live = s;
      U.clear(connBox);
      connBox.classList.toggle('is-floating', s === 'parked');
      if (e) connBox.appendChild(s === 'parked' ? V.reconnectPill() : V.liveError('This page', e));
    }
    // Back from a lesson: bring the idea to do next into view instead of the top of the page.
    function arrived() {
      ui.scrolled = true;
      var from = null;
      try { from = sessionStorage.getItem('mu-from-lesson'); sessionStorage.removeItem('mu-from-lesson'); } catch (e) { /* fine */ }
      if (from !== tid) return;
      requestAnimationFrame(function () {
        var cur = root.querySelector('.pnode.is-current') || root.querySelector('.path');
        if (cur) cur.scrollIntoView({ block: 'center', behavior: 'auto' });
      });
    }
    function sig() { return JSON.stringify(Array.prototype.slice.call(arguments)); }

    // ---------- states ----------

    // Shaped like the page it stands in for (cover beside the header on a laptop), so nothing jumps.
    function loadingView() {
      return U.h('div', { class: 'tp-split', 'aria-hidden': 'true' },
        U.h('div', { class: 'skeleton tp-sk-banner' }),
        U.h('div', { class: 'tp-split-main' },
          U.h('div', { class: 'skeleton sk-line tall' }),
          U.h('div', { class: 'skeleton sk-line' }),
          U.h('div', { class: 'skeleton sk-line short' })));
    }

    // Not here, or could not be loaded: each has a heading of its own (focus goes there) and says
    // so in the title. While the store is still trying (reconnecting, parked included), it is not
    // an error: a calm "Reconnecting…", and the page fills in by itself.
    function goneView() {
      U.setTitle('Topic not found');
      return U.h('div', { class: 'tp-state' }, V.back('#/', 'Your library'),
        V.empty({ h1: true, title: 'This course could not be found', text: 'It may not have loaded. Go back to your library and open it again.', action: { href: '#/', label: 'Your library' } }));
    }
    function errorView() {
      var retrying = !!(failure && failure.retrying);
      if (!retrying) U.setTitle('Topic could not be loaded');
      return U.h('div', { class: 'tp-state' }, V.back('#/', 'Your library'),
        retrying ? null : U.h('h1', { class: 'tp-state-h' }, 'This topic could not be loaded'),
        V.loadError('This topic', failure && failure.e, retrying, { lead: '' }));
    }

    // The planning and failed pages share the ready page's header shape: on a laptop the cover
    // sits beside the words instead of above them.
    function planningParts() {
      return [['planning', sig(topic.query, topic.title, topic.hue), function () {
        return U.h('div', { class: 'tp-planning-in' },
          V.back('#/', 'Your library'),
          U.h('div', { class: 'tp-split' },
            U.h('div', { class: 'tp-banner is-planning' }, V.cover(topic), U.h('div', { class: 'tcard-shimmer' })),
            U.h('div', { class: 'tp-split-main' },
              U.h('p', { class: 'eyebrow' }, 'Planning your topic'),
              U.h('h1', { class: 'tp-title' }, V.asTitle(topic.query || topic.title) || 'Your new topic'),
              // How long, and that it is safe to look away: the plan is made in this page, so it
              // carries on while the app is open (a closed app shows "Planning stopped" later).
              U.h('p', { class: 'muted tp-wait-note' }, 'This usually takes under a minute. It carries on while you look around the app.'),
              U.h('div', { class: 'tp-wait', role: 'status' },
                U.h('div', { class: 'working' }),
                U.h('p', { class: 'tp-wait-line is-in' }, WAITING[ui.line])),
              U.h('div', { class: 'tp-sk-path', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(function (i) {
                return U.h('div', { class: 'tp-sk-node' }, U.h('span', { class: 'skeleton tp-sk-dot' }),
                  U.h('span', { class: 'tp-sk-text' }, U.h('span', { class: 'skeleton sk-line', style: { width: (78 - i * 7) + '%' } }), U.h('span', { class: 'skeleton sk-line short' })));
              })))));
      }]];
    }

    // Planning failed, or stopped (the page that was planning went away: still 'planning' but
    // nothing has happened for a while). Both offer Try again and Delete.
    function failedParts() {
      var stopped = topic.status === 'planning';
      return [['failed', sig(topic.query, topic.title, topic.error, stopped, ui.retrying), function () {
        var q = V.asTitle(topic.query || topic.title) || 'Your new topic';
        return U.h('div', { class: 'tp-failed-in' },
          V.back('#/', 'Your library'),
          U.h('div', { class: 'tp-split' },
            U.h('div', { class: 'tp-banner is-quiet' }, V.cover(topic)),
            U.h('div', { class: 'tp-split-main' },
              U.h('p', { class: 'eyebrow' }, 'New topic'),
              U.h('h1', { class: 'tp-title' }, q),
              U.h('div', { class: 'notice bad', role: 'alert' },
                U.h('div', null,
                  U.h('strong', null, stopped ? 'Planning stopped before it finished. ' : 'Planning did not finish. '),
                  U.h('span', null, !stopped && topic.error ? U.errText(typeof topic.error === 'string' ? { message: topic.error } : topic.error) : 'Nothing was lost. Try again in a moment.'))),
              // Delete is red here too, as on the ready page: it removes the topic for good.
              U.h('div', { class: 'row tp-failed-actions' },
                U.h('button', { class: 'btn', type: 'button', 'data-key': 'retry', disabled: ui.retrying, on: { click: retry } }, ui.retrying ? 'Trying again…' : 'Try again'),
                U.h('button', { class: 'linkish tp-delete', type: 'button', 'data-key': 'delete-failed', on: { click: del } }, 'Delete this topic')),
              ui.retrying ? U.h('div', { class: 'working' }) : null)));
      }]];
    }

    function retry() {
      if (ui.retrying) return;
      var q = topic.query || topic.title, level = topic.level || 'new';
      var job;
      if (U.gen && U.gen.replan) job = Promise.resolve().then(function () { return U.gen.replan(tid); }).then(function () { return tid; });
      else if (U.gen && U.gen.createTopic && q) {
        job = Promise.resolve().then(function () { return U.gen.createTopic(q, { level: level, mode: V.modeOf(topic), intake: topic.intake || null }); }).then(function (newTid) {
          if (!newTid || newTid === tid) return tid;
          // The new topic exists; now let the failed one go.
          deleting = true;
          return U.store.topic.remove(tid).then(function () { return newTid; }, function () { return newTid; });
        });
      } else job = Promise.reject({ message: 'Claude cannot plan topics in this view yet.' });
      ui.retrying = true; render();
      job.then(function (id) {
        ui.retrying = false;
        if (id !== tid) { if (ctx.alive()) U.go('#/t/' + encodeURIComponent(id)); }
        else if (ctx.alive()) render();
      }, function (e) {
        ui.retrying = false; deleting = false;
        U.toast(U.errText(e), { kind: 'bad' });
        if (ctx.alive()) render();
      });
    }

    function del() {
      if (deleting) return;
      var title = V.asTitle(topic.title || topic.query) || 'this topic';
      // With a dossier, the sheet also asks whether to keep it (kept by default): a kept dossier
      // is bound in full while the lessons still exist, and opens later with no course behind it.
      var ask = U.dossier ? U.dossier.confirmDelete(tid, title, progress) : U.confirmSheet({
        title: 'Delete this topic?',
        text: 'This removes “' + title + '”, its lessons, your answers and its review cards from all your devices. You cannot undo this.',
        confirm: 'Delete topic', danger: true,
      }).then(function (yes) { return yes ? { keep: false } : null; });
      ask.then(function (answer) {
        if (!answer || deleting) return;
        deleting = true;
        var first = U.dossier && answer.keep ? U.dossier.keep(tid).catch(function (e) { console.warn('dossier: keep', e); }) : Promise.resolve();
        return first.then(function () { return U.store.topic.remove(tid); }).then(function (r) {
          if (U.dossier && !answer.keep) U.dossier.remove(tid).catch(function (e) { console.warn('dossier: remove', e); });
          // The cover picture goes with the course, unless its kept dossier still shows it.
          if (U.art && !(U.dossier && answer.keep)) U.art.remove(tid).catch(function (e) { console.warn('art: remove', e); });
          U.toast(r && r.leftovers ? 'Topic deleted. A few of its saved pieces could not be cleared yet; they are hidden and will be tidied up later.' : U.dossier && answer.keep ? 'Topic deleted. Its dossier stays in your Library.' : 'Topic deleted.');
          if (U.review && U.review.refreshBadge) try { U.review.refreshBadge(); } catch (e) { console.error(e); }
          if (ctx.alive()) U.go('#/');
        }, function (e) {
          deleting = false;
          U.toast('Could not delete the topic: ' + U.errText(e) + ' Nothing was removed.', { kind: 'bad' });
          if (ctx.alive()) render();
        });
      });
    }

    // ---------- ready ----------

    function readyParts() {
      var ideas = Array.isArray(topic.ideas) ? topic.ideas : [];
      if (U.art) U.art.want([topic]);   // its cover picture, if it has none yet
      var s = V.summary(topic, progress);
      var pi = progress.ideas || {};
      var ideaState = ideas.map(function (i) { var p = pi[i.id] || {}; return [i.id, i.title, i.oneLine, i.deps, i.known, p.stage, p.doneAt, p.known, V.isRead(progress, i.id)]; });
      var cal = progress.calibration || {};
      var r = topic.research || {};
      lw.watch(tid, s.current && !s.allDone ? s.current.id : null);
      // A ready-made course's lessons are never prepared here: the next one not built yet is
      // "Coming soon" (V.soonState).
      var next = V.soonState(topic, lw.state()), busy = ideas.map(function (i) {
        if (s.current && i.id === s.current.id && next === 'soon') return 'soon';
        return !topic.readyMade && (V.lessonBusy(tid, i.id) || (s.current && i.id === s.current.id && next === 'preparing'));
      });
      // The hook is a question in newer plans; older ones may have a statement.
      var hookIs = !topic.hook ? '' : /\?["'”’)]?\s*$/.test(U.plain(topic.hook).trim()) ? 'question' : 'line';
      // Written with the plan, before any research, and never checked in the page: said in calm
      // small words. A ready-made course's build checks them (topic.overviewChecked, set by
      // tools/course/assemble.mjs from a fresh reader's check), and then the note says so.
      var checked = !!topic.overviewChecked;
      wantBack(); wantPic(s); wantBox();
      var ways = ideas.map(function (i, k) { return [guided(i.id, k, s, next), V.readThrough(progress, i.id)]; });
      var mine = ui.box ? ui.box.courses.filter(function (c) { return c.tid === tid; })[0] : null;
      // Only a set the generator has: an unknown or malformed drillSet shows no link.
      var drillSet = U.generator && U.drill && U.validId(topic.drillSet) && U.drill.sets.some(function (x) { return x.id === topic.drillSet; }) ? topic.drillSet : null;
      return [
        ['head', sig(topic.title, topic.query, topic.hook, !!topic.oneBreath, checked, topic.hue, ui.mode || V.modeOf(topic), s.current && s.current.id, s.current && s.current.title, s.index, s.started, s.allDone, s.done > 0, V.way(progress), next, ui.back), function () { return head(s, next); }, 'top'],
        topic.oneBreath ? ['breath', sig(topic.oneBreath, hookIs, checked), function () {
          return U.h('section', { class: 'callout remember tp-breath', 'aria-label': 'In one breath' },
            U.h('p', { class: 'eyebrow' }, 'In one breath'),
            U.h('div', { class: 'reading' }, U.rich(topic.oneBreath)),
            U.h('p', { class: 'tp-overview-note' }, checked
              ? (hookIs ? 'This summary and the ' + hookIs + ' above were' : 'This summary was') + ' checked against the course\'s sources when it was built.'
              : (hookIs ? 'This summary and the ' + hookIs + ' above are' : 'This summary is') + ' Claude\'s overview from what it already knows, not checked against sources.'));
        }] : null,
        ['warm', sig(topic.calibration, cal, progress.calibrationSkipped, ui.reveal, ui.pick, s.done > 0 || s.started), warmup],
        ['path', sig(ideaState, cal, topic.calibration, progress.lastIdea, busy, ui.pic && ui.pic.iid, ways, V.way(progress)), function () {
          var prog = (s.done > 0 || s.started) ? U.h('div', { class: 'tp-progress' },
            U.h('div', { class: 'row' },
              s.allDone ? U.h('span', { class: 'done-note' }, U.icon('tick'), 'All ' + s.total + ' ideas done')
                : U.h('span', { class: 'muted' }, s.done + ' of ' + s.total + ' ideas done')),
            U.h('div', { class: 'bar' + (s.allDone ? ' is-complete' : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(s.total), 'aria-valuenow': String(s.done), 'aria-label': 'Ideas done' }, U.h('i', { style: { width: (s.total ? Math.round((s.done / s.total) * 100) : 0) + '%' } }))) : null;
          return U.h('section', { class: 'tp-path-sec', 'aria-labelledby': 'path-h' },
            U.h('div', { class: 'section-head' }, U.h('h2', { id: 'path-h' }, 'Your path'), prog ? null : U.h('span', { class: 'muted small' }, 'Take them in order, or start anywhere')),
            prog,
            U.h('ol', { class: 'path' }, ideas.map(function (idea, i) { return pathNode(idea, i, ideas, s, busy[i]); })));
        }],
        // Puzzles from this course, once it has cards in the box: flip through just these.
        mine ? ['box', sig(mine), function () { return boxRow(mine, ideas); }] : null,
        // Pen and paper (55-practice.js, 54-problems.js): the course's formula sheet, and mixed
        // problems from its finished lessons once there is one. A course with a set in the problem
        // generator (topic.drillSet, a U.drill.sets id such as 'me180') links to it too.
        topic.readyMade && (U.practice || U.problems) ? ['practise', sig(s.done, drillSet), function () {
          return U.h('section', { class: 'tp-practise', 'aria-labelledby': 'practise-h' },
            U.h('h2', { id: 'practise-h', class: 'tp-practise-h' }, 'Practise on paper'),
            U.h('div', { class: 'tp-practise-row' },
              U.practice ? U.h('a', { class: 'btn secondary small', href: U.practice.sheetHref(tid), 'data-key': 'sheet' }, 'Formula sheet') : null,
              U.problems && s.done > 0 ? U.h('a', { class: 'btn secondary small', href: U.problems.mixHref(tid), 'data-key': 'mix' }, 'Mixed problems') : null),
            drillSet ? U.h('a', { class: 'linkish tp-drill', href: U.generator.href(null, null, drillSet), 'data-key': 'drill' }, 'Fresh problems for every lesson') : null,
            U.strengths ? U.h('a', { class: 'linkish tp-drill tp-weak', href: U.strengths.href(tid), 'data-key': 'weak' }, 'Your strengths and weak spots in this course') : null);
        }] : null,
        U.tutor && U.tutor.open ? ['ask', 'ask', function () {
          return U.h('button', { class: 'btn secondary wide tp-ask', type: 'button', 'data-key': 'ask', on: { click: function () { U.tutor.open({ topic: topic, tid: tid }); } } }, U.icon('chat'), 'Ask Claude about this topic');
        }, 'rail'] : null,
        // A ready-made course is built to read: switching it to Teach and test me would remove its unopened
        // lessons, which only a Claude Code build can write again. So it has no mode switch.
        topic.readyMade ? null : ['mode', sig(V.modeOf(topic), topic.intake, ui.mode), modeSection, 'rail'],
        U.dossier ? ['dossier', sig(U.dossier.on(progress), U.dossier.countOf(dossier), ideas.length), function () { return U.dossier.option(tid, progress, dossier, ideas.length); }, 'rail'] : null,
        ['library', sig(r.status, r.at, r.reason, r.sources, r.error, V.researchStale(topic), avail, ui.researching, lib.groups, lib.checked, ideas.map(function (i) { return [i.id, i.title]; })), function () { return library(ideas); }, 'rail'],
        ['foot', sig(artSig()), function () {
          // A ready-made course is shared and built in Claude Code: it cannot be deleted from here.
          return U.h('div', { class: 'tp-foot' }, picture(), topic.readyMade ? null : U.h('button', { class: 'linkish tp-delete', type: 'button', 'data-key': 'delete', on: { click: del } }, 'Delete this topic'));
        }, 'end'],
      ];
    }

    function head(s, next) {
      // The way in is the current lesson's own button on the path (Dan, 18 Oct: the Library home
      // design), so the header only says whether that lesson is being prepared or ready.
      var note = s.current && !s.allDone ? V.lessonNote(next, s.index + 1, s.started, 'tp-next-note') : null;
      // On a laptop the cover sits beside the title (above the rail), not across the page, so
      // the path starts on the first screen.
      // A ready-made course is reached from its folder (the Library's shelves), so back goes there.
      var shelfId = topic.readyMade && topic.readyMade.shelf;
      return U.h('header', { class: 'tp-head' },
        ui.back ? V.back(ui.back.href, ui.back.label) : U.validId(shelfId) ? V.back('#/shelf/' + encodeURIComponent(shelfId), 'The shelf') : V.back('#/', 'Your library'),
        U.h('div', { class: 'tp-split' },
          U.h('div', { class: 'tp-banner' }, V.cover(topic)),
          U.h('div', { class: 'tp-split-main' },
            U.h('p', { class: 'eyebrow' }, s.total + (s.total === 1 ? ' idea' : ' ideas') + (!topic.readyMade && (ui.mode || V.modeOf(topic)) === 'read' ? ' · Just teach me' : '')),   // the choice shows at once, before the saved topic comes back
            U.h('h1', { class: 'tp-title' }, V.asTitle(topic.title || topic.query)),
            topic.hook ? U.inline(U.h('p', { class: 'tp-hook' }), topic.hook) : null,
            // No summary to say it under (older plans): the question says it itself.
            topic.hook && !topic.oneBreath ? U.h('p', { class: 'tp-overview-note' }, topic.overviewChecked ? 'Checked against the course\'s sources when it was built.' : 'Claude\'s overview from what it already knows, not checked against sources.') : null,
            note, goOn(s, next))));
    }
    // Straight to the lesson he is on, from the top of the page (audit, 13 Nov: on a phone its
    // button on the path was four to five screens down). The way he last chose; the path's own
    // buttons stay as they are. Not while that lesson is coming soon, and not on a finished course.
    function goOn(s, next) {
      if (!topic.readyMade || !s.current || s.allDone || next === 'soon' || next === 'preparing') return null;
      var n = s.index + 1, begun = s.started || s.done > 0;
      return U.h('p', { class: 'tp-goon' }, U.h('a', { class: 'btn tp-goon-btn', href: V.lessonHref(tid, s.current.id, null, guided(s.current.id, s.index, s, next) ? V.way(progress) : 'quiz'), 'data-key': 'go-on' },
        (begun ? 'Continue: lesson ' : 'Start lesson ') + n, U.icon('arrow')));
    }
    // The folder a ready-made course sits in, from its shelf (one read): back goes there, by name.
    function wantBack() {
      var rm = topic.readyMade, sid = rm && rm.shelf;
      if (ui.backAsked || !U.validId(sid) || !U.shelves) return;
      ui.backAsked = true;
      U.store.shelves.get(sid).then(function (shelf) {
        var f = U.shelves.folders(shelf).filter(function (f) { return U.shelves.courses(f).some(function (c) { return c.tid === tid || (rm.course && c.id === rm.course); }); })[0];
        if (!f || !ctx.alive()) return;
        ui.back = { href: '#/shelf/' + encodeURIComponent(sid) + '/' + encodeURIComponent(f.id), label: U.shelves.str(f.title) };
        schedule();
      }, function () { /* back still goes to the shelf */ });
    }
    // The current lesson's first drawing: the first show page's picture in its guide doc (written by
    // the build tools), shown as an image, never as markup. No guide doc, no picture.
    function wantPic(s) {
      var iid = s.current && !s.allDone ? s.current.id : null;
      if (iid === ui.picFor) return;
      ui.picFor = iid; ui.pic = null;
      if (!iid || !U.store.guide) return;
      U.store.guide.get(tid, iid).then(function (g) {
        if (!ctx.alive() || ui.picFor !== iid) return;
        var page = (g && Array.isArray(g.pages) ? g.pages : []).filter(function (p) { return p && p.kind === 'show' && typeof p.svg === 'string' && /^<svg[\s>]/.test(p.svg); })[0];
        if (!page) return;
        // Sized by its viewBox: the width and height the build drew it at are taken off its root.
        var markup = page.svg.replace(/^<svg\b[^>]*>/, function (open) { return open.replace(/\s(width|height)="[^"]*"/g, ''); });
        ui.pic = { iid: iid, src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup) };
        schedule();
      }, function () { /* the path stays as text */ });
    }
    // Which lessons can be read through (53-read.js), from what the page already knows, never by
    // reading the guides (100-240 KB each): in a ready-made course every built steps lesson has
    // one (tools/course/assemble.mjs), and a lesson is built when it is done, comes before the
    // current one, or is the current one with its lesson ready (not V.soonState's 'soon'). Should
    // its guide turn out to be missing, the read-through opens the lesson instead, quietly.
    function guided(iid, k, s, next) {
      if (!topic || !topic.readyMade || !U.readThrough) return false;
      if (V.isDone(progress, iid)) return true;
      if (!s.current || s.allDone) return false;
      return k < s.index || (s.current.id === iid && next === 'ready');
    }
    // Only while the box is shown (U.flags.puzzleBox, 00-core.js): hidden, no row and no read.
    function wantBox() {
      if (!U.flags.puzzleBox || ui.box || ui.boxAsked || !U.review || typeof U.review.box !== 'function') return;
      ui.boxAsked = true;
      Promise.resolve().then(function () { return U.review.box(); }).then(function (b) { if (ctx.alive() && b) { ui.box = b; schedule(); } }, function () { /* no row */ });
    }
    // "8 puzzles from lessons 1 to 3 · flip through", in the course's tone, opening a review of
    // this course's puzzles only.
    function boxRow(mine, ideas) {
      var nums = mine.ideas.map(function (iid) { return ideas.map(function (i) { return i.id; }).indexOf(iid) + 1; }).filter(function (n) { return n > 0; }).sort(function (a, b) { return a - b; });
      var from = !nums.length ? '' : nums[0] === nums[nums.length - 1] ? ' from lesson ' + nums[0] : ' from lessons ' + nums[0] + ' to ' + nums[nums.length - 1];
      return U.h('a', { class: 'today-row tp-box', 'data-tone': V.toneOf(topic.title, topic), href: '#/review?topic=' + encodeURIComponent(tid) },
        U.h('span', { class: 'today-ico', 'aria-hidden': 'true' }, U.icon('puzzle')),
        U.h('span', { class: 'today-text' },
          U.h('strong', null, (mine.n === 1 ? '1 puzzle' : mine.n + ' puzzles') + from),
          U.h('span', { class: 'muted small' }, 'Flip through, when you like')),
        U.icon('arrow', 'today-go'));
    }

    // ---------- the cover picture (35-art.js) ----------
    // Said plainly to be drawn by an image model, for decoration, with a way to draw another.
    function artSig() { return U.art ? [U.art.wanted(), U.art.state(tid), !!U.art.src(tid), (U.art.doc(tid) || {}).code || null] : null; }
    function picture() {
      if (!U.art || !U.art.wanted()) return null;
      var st = U.art.state(tid), d = U.art.doc(tid);
      function again(label) { return U.h('button', { class: 'linkish tp-art-btn', type: 'button', 'data-key': 'art', on: { click: redraw } }, label); }
      // Keyed like the buttons, so focus stays here when the line changes under it.
      if (st === 'making' || st === 'queued') return U.h('p', { class: 'muted small tp-art', role: 'status', tabindex: '-1', 'data-key': 'art' }, U.h('span', { class: 'v-dot', 'aria-hidden': 'true' }), 'Drawing a cover picture for this course…');
      if (st === 'failed') return U.h('p', { class: 'muted small tp-art', role: 'status' }, 'The cover picture could not be drawn: ' + U.art.why(d) + ' ', again('Try again'));
      if (st === 'ready') return U.h('p', { class: 'muted small tp-art' }, 'The cover picture was drawn by an image model, for decoration only. ', again('Draw a new one'));
      return null;
    }
    function redraw() {
      // A picture is decoration: what happened is said calmly, never in red.
      U.art.make(tid, { force: true }).then(function (r) {
        if (r === 'unavailable') U.toast('Claude MCP, your Hugging Face connector, is not connected here, so no picture can be drawn.');
        else if (r === 'busy') U.toast('A picture for this course is already being drawn.');
      }, function () { /* the line below the path says what happened */ });
      schedule();
    }

    // preparing: its lesson is being written or built (it opens on the preparation card); 'soon':
    // a ready-made course's lesson not built yet.
    function pathNode(idea, i, ideas, s, preparing) {
      var st = (progress.ideas && progress.ideas[idea.id]) || {};
      var done = st.stage === 'done';
      var current = s.current && s.current.id === idea.id;
      var started = !done && !!st.stage;
      var depIds = Array.isArray(idea.deps) ? idea.deps : [];
      // "Builds on the idea just before" is what the path already shows; only say more.
      if (depIds.length === 1 && i > 0 && depIds[0] === ideas[i - 1].id) depIds = [];
      var deps = depIds.map(function (d) {
        var x = ideas.filter(function (k) { return k.id === d; })[0];
        return x ? x.title : null;
      }).filter(Boolean);
      // A finished idea he chose only to read says "Read", never "Done" as if tested. A lesson that
      // can be taken two ways (a guide) says "Quizzed" when he quizzed through it and "Read" when he
      // only read it through (V.readThrough).
      var two = guided(idea.id, i, s, V.soonState(topic, lw.state())), way = V.way(progress), other = way === 'read' ? 'quiz' : 'read';
      var kicker = done ? (two ? (V.readThrough(progress, idea.id) ? 'Read' : 'Quizzed') : V.isRead(progress, idea.id) ? 'Read' : 'Done') + (st.doneAt ? ' · ' + V.day(st.doneAt) : '')
        : current ? (s.started ? 'In progress' : (s.done === 0 ? 'Start here' : 'Up next'))
        : started ? 'Started' : 'Idea ' + (i + 1);
      var cls = 'pnode' + (done ? ' is-done' : '') + (current ? ' is-current' : '') + (two ? ' has-ways' : '');
      var inner = [
        U.h('span', { class: 'pnode-mark', 'aria-hidden': 'true' }, done ? U.icon('tick') : String(i + 1)),
        U.h('span', { class: 'pnode-body' },
          U.h('span', { class: 'pnode-kicker' }, kicker),
          U.h('span', { class: 'pnode-title' }, idea.title),
          idea.oneLine ? U.line(U.h('span', { class: 'pnode-line' }), idea.oneLine) : null,
          preparing === 'soon' ? U.h('span', { class: 'pnode-prep is-soon' }, 'Coming soon')
            : preparing ? U.h('span', { class: 'pnode-prep' }, U.h('span', { class: 'v-dot', 'aria-hidden': 'true' }), 'Being prepared…') : null,
          mayKnow(idea, st) && !done ? U.h('span', { class: 'pnode-known' }, 'You may already know this') : null,
          deps.length ? U.h('span', { class: 'pnode-deps' }, 'Builds on ' + deps.map(function (t) { return '“' + t + '”'; }).join(' and ')) : null,
          current && ui.pic && ui.pic.iid === idea.id ? U.h('span', { class: 'pnode-pic', 'aria-hidden': 'true' }, U.h('img', { src: ui.pic.src, alt: '', decoding: 'async' })) : null,
          current && !two ? U.h('span', { class: 'btn small pnode-btn' }, s.started ? 'Continue' : topic.readyMade ? 'Start this lesson' : 'Start this idea', U.icon('arrow')) : null,
          current && two ? wayButtons(idea, way, other) : null)];
      if (!two) return U.h('li', { class: cls }, U.h('a', { class: 'pnode-link', href: V.lessonHref(tid, idea.id, null, 'quiz'), 'data-key': 'idea-' + idea.id }, inner));
      // Two ways in: the current lesson's card holds both as buttons (his last choice first);
      // another lesson's row opens his last choice, with the other way as a quiet link under it.
      if (current) return U.h('li', { class: cls }, U.h('div', { class: 'pnode-link pnode-static' }, inner));
      return U.h('li', { class: cls },
        U.h('a', { class: 'pnode-link', href: V.lessonHref(tid, idea.id, null, way), 'data-key': 'idea-' + idea.id, 'aria-label': idea.title + ', ' + kicker + ': ' + WAYS[way] }, inner),
        U.h('p', { class: 'pnode-alt' }, wayLink(idea, other, 'linkish', 'or ' + WAYS[other].charAt(0).toLowerCase() + WAYS[other].slice(1)),
          done ? problemsLink(idea, st) : null));
    }
    // A finished lesson's problem set (54-problems.js): its worked examples with a figure for an
    // answer, worked on paper and typed in; the last score beside it once he has worked them.
    function problemsLink(idea, st) {
      if (!U.problems) return null;
      var pb = st.problems && Number(st.problems.of) > 0 ? st.problems : null;
      // The dot travels with its link, so a wrapped line never ends on a dangling dot.
      return [' ', U.h('span', { class: 'pnode-pb' }, U.h('span', { class: 'pnode-sep', 'aria-hidden': 'true' }, '· '),
        U.h('a', { class: 'linkish pnode-problems', href: U.problems.href(tid, idea.id), 'data-key': 'problems-' + idea.id },
          pb ? 'Problems: ' + Number(pb.first) + ' of ' + Number(pb.of) + ' first time' : 'Work the problems'))];
    }
    var WAYS = { quiz: 'Quiz me through it', read: 'Just read it through' };
    function wayLink(idea, way, cls, label) {
      return U.h('a', { class: cls, href: V.lessonHref(tid, idea.id, null, way), 'data-key': 'way-' + way + '-' + idea.id, dataset: { way: way },
        on: { click: function () { V.setWay(tid, way, progress); } } }, label || WAYS[way], cls === 'linkish' ? null : U.icon('arrow'));
    }
    function wayButtons(idea, way, other) {
      return U.h('span', { class: 'pnode-ways' }, wayLink(idea, way, 'btn small pnode-way'), wayLink(idea, other, 'btn small secondary pnode-way'));
    }

    // Known from the plan, from progress, or from a right warm-up answer about this idea.
    function mayKnow(idea, st) {
      if (idea.known || st.known) return true;
      var ans = progress.calibration || {};
      return (Array.isArray(topic.calibration) ? topic.calibration : []).some(function (q) {
        return q && q.iid === idea.id && typeof ans[q.id] === 'number' && ans[q.id] === q.answer;
      });
    }

    // ---------- how he is learning it (topic.mode), and what he told Claude (topic.intake) ----------
    // The mode is a radio group like Learn's; switching it saves topic.mode at once and applies to
    // the lessons written after it (an idea already started keeps its lesson, so the note says
    // "the ideas you have not started yet"). "What you told me" is his intake answers, shown back.
    function modeSection() {
      var cur = ui.mode || V.modeOf(topic);
      var opts = V.MODES.map(function (m) {
        return U.h('button', { class: 'seg-btn', type: 'button', role: 'radio', 'aria-checked': String(m[0] === cur), 'data-key': 'mode-' + m[0], dataset: { mode: m[0] }, on: { click: function () { setMode(m[0]); } } }, m[1]);
      });
      return U.h('section', { class: 'tp-mode', 'aria-labelledby': 'mode-h' },
        U.h('div', { class: 'section-head' }, U.h('h2', { id: 'mode-h' }, 'How you are learning this')),
        U.radios(U.h('div', { class: 'seg tp-modes', role: 'radiogroup', 'aria-labelledby': 'mode-h', 'aria-describedby': 'mode-applies' }, opts)),
        // Review cards are named only while the puzzle box shows them (U.flags.puzzleBox).
        U.h('p', { class: 'muted small tp-mode-note' }, !U.flags.puzzleBox
          ? (cur === 'read' ? 'The reading and the interactive for each idea: no questions.' : 'A guess first, a say-it-back and quick checks for each idea.')
          : cur === 'read' ? 'The reading and the interactive for each idea: no questions and no review cards.' : 'A guess first, a say-it-back and quick checks for each idea, then review cards so it sticks.'),
        U.h('p', { class: 'muted small tp-mode-applies', id: 'mode-applies' }, 'Applies to the ideas you have not started yet.'),
        told());
    }
    function setMode(m) {
      if (topic.readyMade || m === (ui.mode || V.modeOf(topic))) return;
      var was = ui.mode;
      ui.mode = m;
      // Shown at once; the section is drawn again on the next frame (after the radio group has
      // moved focus), and focus stays on the option by its key.
      Array.prototype.forEach.call(root.querySelectorAll('.tp-modes [role="radio"]'), function (b) { b.setAttribute('aria-checked', String(b.dataset.mode === m)); });
      schedule();
      U.store.topic.update(tid, { mode: m }).then(function () {
        // Back to Teach and test me: an idea not begun yet whose lesson was written to read has no
        // questions, so it is written again (with them) when it is next opened or prepared.
        if (m !== 'study') return;
        return U.store.lesson.list(tid).then(function (docs) {
          (docs || []).forEach(function (d) {
            var p = ((progress && progress.ideas) || {})[d.__id] || {};
            if (d && d.lesson && d.lesson.mode === 'read' && !p.startedAt) U.store.lesson.remove(tid, d.__id).catch(function () { /* left as it is */ });
          });
        }, function () { /* left as they are */ });
      }, function () {
        // The store has told Dan; the switch shows what is saved.
        if (ui.mode === m) ui.mode = was || null;
        if (ctx.alive()) schedule();
      });
    }
    // His intake answers, as he gave them: each question with what he picked and wrote.
    function told() {
      // A ready-made course's intake answers are the build's, not his: never shown as what he said.
      if (topic.readyMade) return null;
      var it = topic.intake, qs = it && Array.isArray(it.questions) ? it.questions : [], ans = (it && it.answers) || {};
      var rows = qs.map(function (q) {
        var a = q && ans[q.id];
        if (!a) return null;
        var said = (Array.isArray(a.picked) ? a.picked : []).map(String).filter(Boolean);
        if (a.other && String(a.other).trim()) said.push(String(a.other).trim());
        return said.length ? U.h('div', { class: 'tp-told-row' }, U.h('dt', null, U.plain(String(q.q || ''))), U.h('dd', null, said.join('; '))) : null;
      }).filter(Boolean);
      if (!rows.length) return null;
      return U.h('div', { class: 'tp-told' }, U.h('h3', { class: 'tp-told-h' }, 'What you told me'), U.h('dl', { class: 'tp-told-list' }, rows));
    }

    // ---------- warm-up (calibration) ----------

    // What takes focus after Next question, Done, Skip or "Try the warm-up questions" (render()).
    var WARM_NEXT = '.tp-warm-q, .tp-warm-done, .tp-warm-again';

    function warmup() {
      // "Just teach me": no questions anywhere, the warm-up included.
      if (V.modeOf && V.modeOf(topic) === 'read') return null;
      var qs = (Array.isArray(topic.calibration) ? topic.calibration : []).filter(function (q) { return q && q.id && q.q && Array.isArray(q.options) && q.options.length; });
      if (!qs.length) return null;
      var ans = progress.calibration || {};
      function answered(q) { return typeof ans[q.id] === 'number'; }
      var done = qs.filter(answered);
      var revealQ = ui.reveal ? qs.filter(function (q) { return q.id === ui.reveal; })[0] : null;
      var s = V.summary(topic, progress);
      var begun = s.done > 0 || s.started;

      if (!revealQ && (done.length === qs.length || progress.calibrationSkipped || begun)) {
        if (!done.length) {
          if (begun) return null; // he is already learning: the warm-up has done its job
          return U.h('p', { class: 'tp-warm-again' }, U.h('button', { class: 'linkish', type: 'button', 'data-key': 'warm-again', on: { click: function () {
            progress = Object.assign({}, progress, { calibrationSkipped: false });
            U.store.progress.patch(tid, { calibrationSkipped: false }).catch(function () { /* told */ });
            ui.focus = WARM_NEXT; render();
          } } }, 'Try the ' + (qs.length === 1 ? 'warm-up question' : qs.length + ' warm-up questions')));
        }
        var right = done.filter(function (q) { return ans[q.id] === q.answer; }).length;
        var note = right === done.length ? 'You already know some of this. The early ideas may go quickly.'
          : right === 0 ? 'All new ground, which is the best kind. The path starts from the beginning.'
          : 'A good place to start. The path fills in the rest.';
        return U.h('div', { class: 'tp-warm-done' },
          U.h('span', { class: 'eyebrow' }, 'Warm-up'),
          U.h('p', null, U.h('strong', null, right + ' of ' + done.length + ' right. '), U.h('span', { class: 'muted' }, note)));
      }

      var q = revealQ || qs.filter(function (x) { return !answered(x); })[0];
      var idx = qs.indexOf(q), picked = ans[q.id], revealing = !!revealQ;
      var chosen = !revealing && ui.pick && ui.pick.q === q.id ? ui.pick.i : null;
      var options = q.options.map(function (opt, i) {
        var cls = 'option';
        if (revealing && i === q.answer) cls += ' correct';
        else if (revealing && i === picked) cls += ' wrong';
        return U.h('button', { class: cls, type: 'button', disabled: revealing, 'aria-pressed': (revealing ? i === picked : i === chosen) ? 'true' : 'false', 'data-key': 'warm-' + q.id + '-' + i, on: { click: function () { choose(q, i); } } },
          U.plain(opt));
      });
      var isLast = qs.filter(function (x) { return !answered(x) && x.id !== q.id; }).length === 0;
      return U.h('section', { class: 'card tp-warm', 'aria-labelledby': 'warm-h' },
        U.h('div', { class: 'row tp-warm-top' },
          U.h('p', { class: 'eyebrow grow', id: 'warm-h' }, 'Warm-up · ' + (idx + 1) + ' of ' + qs.length),
          revealing ? null : U.h('button', { class: 'linkish tp-skip', type: 'button', 'data-key': 'warm-skip', on: { click: skip } }, 'Skip')),
        idx === 0 && !revealing ? U.h('p', { class: 'muted small' }, 'A quick look at where you stand. It never locks anything.') : null,
        U.inline(U.h('p', { class: 'tp-warm-q' }), q.q),
        U.h('div', { class: 'options', role: 'group', 'aria-label': 'Answers' }, options),
        revealing ? U.h('div', { class: 'tp-warm-why', role: 'status' },
          U.h('p', { class: 'tp-warm-verdict' }, picked === q.answer ? 'Right.' : 'Not quite. The answer is “' + U.plain(q.options[q.answer] || '') + '”.'),
          q.why ? U.h('div', { class: 'muted' }, U.rich(q.why)) : null,
          // The plan's answer, never checked against sources (the lessons are where they come in).
          U.h('p', { class: 'tp-overview-note' }, 'Claude\'s answer from what it already knows, not checked against sources.'),
          U.h('button', { class: 'btn small', type: 'button', 'data-key': 'warm-next', on: { click: function () { ui.reveal = null; ui.focus = WARM_NEXT; render(); } } }, isLast ? 'Done' : 'Next question'))
          : U.h('div', { class: 'tp-warm-go' }, U.h('button', { class: 'btn small tp-warm-check', type: 'button', 'data-key': 'warm-check', disabled: chosen == null, on: { click: function () { if (chosen != null) pick(q, chosen); } } }, 'Check')));
    }

    function choose(q, i) {
      ui.pick = { q: q.id, i: i };
      render();
      var check = root.querySelector('[data-key="warm-check"]');
      var opt = root.querySelector('[data-key="warm-' + q.id + '-' + i + '"]');
      if (opt) try { opt.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      void check;
    }

    function pick(q, i) {
      ui.reveal = q.id;
      ui.pick = null;
      var cal = Object.assign({}, progress.calibration || {});
      cal[q.id] = i;
      progress = Object.assign({}, progress, { calibration: cal });
      var patch = { calibration: {} };
      patch.calibration[q.id] = i;
      U.store.progress.patch(tid, patch).catch(function () { /* the store already told Dan */ });
      render();
      var next = root.querySelector('[data-key="warm-next"]');
      if (next) try { next.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }

    function skip() {
      progress = Object.assign({}, progress, { calibrationSkipped: true });
      U.store.progress.patch(tid, { calibrationSkipped: true }).catch(function () { /* told */ });
      ui.focus = WARM_NEXT; render();
    }

    // ---------- library ----------

    function loadLibrary() {
      var r = topic.research || {};
      var ideas = Array.isArray(topic.ideas) ? topic.ideas : [];
      var key = [r.status, r.at, r.sources, ideas.map(function (i) { return i.id; }).join(',')].join('|');
      if (key === lib.key) return;
      lib.key = key;
      var keys = ['topic'].concat(ideas.map(function (i) { return i.id; }));
      Promise.all(keys.map(function (k) { return U.store.research.get(tid, k).catch(function () { return null; }); })).then(function (docs) {
        if (key !== lib.key) return;
        var seen = {};
        lib.groups = docs.map(function (d, i) {
          var list = (d && Array.isArray(d.sources) ? d.sources : []).filter(function (src) {
            if (!src || !(src.title || src.url)) return false;
            var id = src.url || src.title;
            if (seen[id]) return false;
            seen[id] = true;
            return true;
          });
          return { key: keys[i], sources: list };
        }).filter(function (g) { return g.sources.length; });
        schedule();
      });
      // A ready-made course carries its count on the topic doc (assemble.mjs: topic.checked), so
      // the page does not read every lesson doc to say one sentence (audit, 13 Nov: 1.8 MB an open).
      var tc = topic.checked;
      if (tc && typeof tc === 'object' && tc.ready >= 0 && tc.checked >= 0) lib.checked = { ready: +tc.ready || 0, checked: +tc.checked || 0 };
      else if (!topic.readyMade) loadChecked();
    }
    // How many whole lessons were checked against their sources (doc.verified.status 'done',
    // with sources), so the Library claims a check only as far as it is true.
    function loadChecked() {
      var seq = ++lib.seq;
      U.store.lesson.list(tid).then(function (docs) {
        if (seq !== lib.seq || !ctx.alive()) return;
        var c = { ready: 0, checked: 0 };
        (docs || []).forEach(function (d) {
          if (!d || d.status !== 'ready' || !d.lesson) return;
          c.ready++;
          if (d.verified && d.verified.status === 'done' && Array.isArray(d.lesson.sources) && d.lesson.sources.length) c.checked++;
        });
        lib.checked = c;
        schedule();
      }, function () { /* the Library then says only what research found */ });
    }

    function library(ideas) {
      var r = topic.research || {};
      var count = (lib.groups || []).reduce(function (n, g) { return n + g.sources.length; }, 0);
      var status, stale = V.researchStale(topic);
      var none = V.sourcesNone(topic) && !count;
      if (ui.researching || (r.status === 'running' && !stale)) {
        status = U.h('div', { class: 'lib-status is-running' }, U.h('span', null, 'Checking sources…'), U.h('div', { class: 'working' }));
      } else if (r.status === 'done' && !none) {
        // What research found, and no more: the first lesson is often written before research
        // finishes, and a lesson's fact-check can fail. Each lesson says which it is (its Sources
        // and whether they were checked, or "Not yet source-checked"; 50-lesson.js), so this says
        // lessons were checked only when every whole lesson was, and otherwise how many were.
        var ck = lib.checked, note = 'Each lesson lists the sources it drew on, or says it was written without them.';
        if (ck && ck.ready && ck.checked === ck.ready) note = 'Each lesson is checked against them before it opens.';
        else if (ck && ck.checked) note += ' ' + ck.checked + ' of the ' + ck.ready + ' lessons written so far ' + (ck.checked === 1 ? 'was' : 'were') + ' checked against them.';
        status = [
          U.h('p', { class: 'lib-status is-done' }, U.icon('tick'), U.h('span', null, 'Research found ' + (count ? count + (count === 1 ? ' source' : ' sources') : 'sources'))),
          U.h('p', { class: 'lib-note' }, note),
        ];
      } else {
        // A check left 'running' by a page that went away counts as not finished; one that ran
        // but could not confirm any source says so, since it did finish.
        var text = none ? 'The source check ran but could not confirm a single source, so these lessons are not source-checked.'
          : r.status === 'failed' || stale ? 'The source check did not finish, so these lessons are not source-checked yet.' : 'Not source-checked yet.';
        if (avail === false) text += ' Connect Parallel Search in Claude\'s settings to add sources.';
        // Never for a ready-made course: its research is done in Claude Code, not here.
        var again = (r.status === 'failed' || stale || none) && avail !== false && !topic.readyMade && U.gen && typeof U.gen.research === 'function'
          ? U.h('button', { class: 'linkish lib-retry', type: 'button', 'data-key': 'research-again', on: { click: researchAgain } }, 'Check the sources again') : null;
        status = U.h('div', { class: 'lib-status is-none' }, U.h('p', null, text), again);
      }
      var groups = (lib.groups || []).map(function (g) {
        var idea = g.key === 'topic' ? null : ideas.filter(function (i) { return i.id === g.key; })[0];
        return U.h('div', { class: 'lib-group' },
          g.key === 'topic' ? null : U.h('h3', { class: 'lib-group-h' }, 'For “' + (idea ? idea.title : g.key) + '”'),
          U.h('ol', { class: 'sources' }, g.sources.map(sourceItem)));
      });
      // The cards fold away under the status (a ready-made course can have 18), open only when
      // Dan asks; the fold's state survives a redraw (ui.lib). The chevron is the lesson's.
      var fold = !count ? groups : U.h('details', { class: 'lib-fold', open: ui.lib, on: { toggle: function (e) { ui.lib = !!e.target.open; } } },
        U.h('summary', { 'data-key': 'lib-fold' }, U.h('span', null, count === 1 ? 'Show the source' : 'Show all ' + count + ' sources'), U.h('span', { class: 'lsn-chev', 'aria-hidden': 'true' }, U.icon('back'))),
        U.h('div', { class: 'lib-fold-body' }, groups));
      return U.h('section', { class: 'tp-lib', 'aria-labelledby': 'lib-h' },
        U.h('div', { class: 'section-head' }, U.h('h2', { id: 'lib-h' }, 'Sources')),
        status, fold);
    }

    function researchAgain() {
      if (ui.researching) return;
      ui.researching = true; render();
      Promise.resolve().then(function () { return U.gen.research(tid); }).catch(function () { /* research never rejects */ }).then(function () {
        ui.researching = false;
        if (ctx.alive()) render();
      });
    }

    function sourceItem(src) {
      var site = V.site(src.url);
      return U.h('li', { class: 'src' },
        V.extLink(src.url, src.title || site || src.url, 'src-title'),
        site ? U.h('span', { class: 'src-site' }, site) : null,
        src.quote ? U.h('blockquote', { class: 'src-quote' }, '“' + String(src.quote).replace(/^["“]|["”]$/g, '') + '”') : null);
    }

    return function () {
      stops.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
      clearInterval(timer);
      clearTimeout(stuckTimer);
      clearTimeout(slowTimer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, { tab: 'library', title: 'Topic' });
})();
