// Offline copy, the live side (Dan, 6 Dec: "Turn this into an offline ready file as well as being
// online"; Android phone or laptop, no compression). Settings' "Save an offline copy" reads every
// document the app reads (shelves, course pictures, topics with their lessons, guides, research,
// case files and formula sheets, and Dan's own profile, progress, review cards, dossiers and answer log) and
// saves one HTML file: this page's own shell, styles and script with those documents inside, which
// 05-offline.js runs from the file with no connection. "Save an offline folder" (Dan, 12 Dec) saves
// the same as a zip of a folder: the page, its documents in data/*.js beside it, and the app's fonts
// (fonts/*, so the copy looks as the live app does). "Bring in offline progress" takes the file
// an offline copy's "Save my progress" wrote and merges it into the db (merge3, below), so study
// done away from signal lands in the live app. Pure helpers (merge3, mergeCards, parts) take no DOM
// and run in Node tests. Contract: docs/ARCHITECTURE.md section 13.
U.SHELL = "@@SHELL@@"; // {head, body}: app/src/head.html and body.html, filled by tools/build.mjs
U.offlineCopy = (function () {
  'use strict';
  var O = {};
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  // JSON with keys in order, so two copies of one document compare equal however they were built.
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (isObj(v)) return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return v === undefined ? 'null' : JSON.stringify(v);
  }
  function same(a, b) { return canon(a == null ? null : a) === canon(b == null ? null : b); }
  O.same = same;

  // Three-way merge of one value: base (the offline copy's own version when it was made), live
  // (the db now) and off (the offline copy now). A side that left it as it was gives way to the
  // side that changed it; where both changed an object, each key is merged the same way; where
  // both changed the same plain value, `offWins` decides. undefined: absent.
  O.merge3 = function (base, live, off, offWins) {
    if (same(off, base)) return live;
    if (same(live, base) || same(live, off)) return off;
    if (isObj(live) && isObj(off) && (base === undefined || base === null || isObj(base))) {
      var b = isObj(base) ? base : {}, out = {}, keys = {};
      [b, live, off].forEach(function (o) { Object.keys(o).forEach(function (k) { keys[k] = 1; }); });
      Object.keys(keys).forEach(function (k) {
        var v = O.merge3(b[k], live[k], off[k], offWins);
        if (v !== undefined) out[k] = v;
      });
      return out;
    }
    return offWins ? off : live;
  };
  // When a review card was last reviewed (or made): a card changed on both sides keeps the one
  // reviewed last, whole, so its schedule never mixes two histories.
  function cardAt(c) {
    if (!isObj(c)) return '';
    var h = Array.isArray(c.hist) && c.hist.length ? c.hist[c.hist.length - 1].at : '';
    return String((c.s && c.s.last) || h || c.learnedAt || c.createdAt || '');
  }
  O.mergeCards = function (base, live, off) {
    var bc = (isObj(base) && isObj(base.cards)) ? base.cards : {}, lc = (isObj(live) && isObj(live.cards)) ? live.cards : {}, oc = (isObj(off) && isObj(off.cards)) ? off.cards : {};
    var out = O.merge3(base ? Object.assign({}, base, { cards: null }) : undefined, live ? Object.assign({}, live, { cards: null }) : undefined, off ? Object.assign({}, off, { cards: null }) : undefined, true) || {};
    var cards = {}, ids = {};
    [bc, lc, oc].forEach(function (o) { Object.keys(o).forEach(function (k) { ids[k] = 1; }); });
    Object.keys(ids).forEach(function (id) {
      var b = bc[id], l = lc[id], o = oc[id], v;
      if (same(o, b)) v = l;
      else if (same(l, b) || same(l, o)) v = o;
      else v = !l ? o : !o ? l : (cardAt(o) >= cardAt(l) ? o : l);
      if (v) cards[id] = v;
    });
    out.cards = cards;
    return out;
  };

  // ---------- Save an offline copy ----------
  // Every document the app reads -> {path: data}. onStep(done, of) after each course.
  O.gather = function (onStep) {
    var db = U.rt.db, uid = U.rt.uid;
    if (!db || !uid) return Promise.reject({ code: 'unavailable', message: 'Your saved work has not loaded yet. Try again in a moment.' });
    var docs = {}, me = 'data/users/' + uid;
    function coll(path) {
      return db.collection(path).get().then(function (q) {
        var ids = [];
        q.docs.forEach(function (d) { var v = d.data(); if (v) { docs[path + '/' + d.id] = v; ids.push(d.id); } });
        return ids;
      });
    }
    function one(path) { return db.doc(path).get().then(function (s) { var v = s && s.exists ? s.data() : null; if (v) docs[path] = v; }); }
    function inTurn(jobs, n) {
      var i = 0;
      function next() { if (i >= jobs.length) return Promise.resolve(); var job = jobs[i++]; return job().then(next); }
      var lanes = [];
      for (var k = 0; k < Math.min(n, jobs.length); k++) lanes.push(next());
      return Promise.all(lanes);
    }
    return Promise.all([coll('shelves'), coll('art'), coll('topics'), one(me + '/profile'), coll(me + '/profile/progress'),
      coll(me + '/profile/cards'), coll(me + '/profile/dossiers'), coll(me + '/profile/answers')]).then(function (r) {
      var tids = r[2], done = 0;
      var jobs = tids.map(function (tid) {
        return function () {
          var t = 'topics/' + tid;
          return Promise.all([coll(t + '/lessons'), coll(t + '/guide'), coll(t + '/research'), one(t + '/case/file'), one(t + '/sheet/main')])
            .then(function () { done++; if (onStep) onStep(done, tids.length); });
        };
      });
      r[6].forEach(function (tid) { jobs.push(function () { return coll(me + '/profile/dossiers/' + tid + '/chapters'); }); });
      return inTurn(jobs, 4).then(function () { return tids.length; });
    }).then(function (courses) {
      return { app: 'My University', kind: 'offline', v: 1, copy: U.id('c'), madeAt: U.now(), build: U.BUILD, uid: uid, courses: courses, docs: docs };
    });
  };
  // JSON inside a script element: every "<" is escaped as the six characters \u003c, so nothing in it can end the element early.
  function safe(s) { return s.replace(/</g, '\\u003c'); }
  // ---------- the fonts, carried by a copy ----------
  // Online the app loads its fonts from Google Fonts; a copy carries them, from the db's fonts/*
  // documents (tools/fonts.mjs: fonts/faces lists each face, one document per font file).
  // -> {faces: [{family, style, weight, range, file}], licence, files: {file: base64}} | null.
  O.gatherFonts = function () {
    var db = U.rt.db;
    if (!db) return Promise.resolve(null);
    return db.collection('fonts').get().then(function (q) {
      var out = { faces: [], licence: '', files: {} };
      q.docs.forEach(function (d) {
        var v = d.data();
        if (!isObj(v)) return;
        if (d.id === 'faces') { out.faces = Array.isArray(v.faces) ? v.faces : []; out.licence = String(v.licence || ''); }
        else if (typeof v.file === 'string' && typeof v.b64 === 'string') out.files[v.file] = v.b64;
      });
      out.faces = out.faces.filter(function (f) { return isObj(f) && out.files[f.file]; });
      return out.faces.length ? out : null;
    }, function () { return null; });
  };
  // The @font-face rules for those fonts, each file inside as a data: URL (no origin rules in any
  // browser, from a file or a folder). Pure.
  O.fontCss = function (fonts) {
    if (!fonts || !fonts.faces.length) return '';
    return fonts.faces.map(function (f) {
      return "@font-face{font-family:'" + String(f.family).replace(/[^\w ]/g, '') + "';font-style:" + (f.style === 'italic' ? 'italic' : 'normal') +
        ';font-weight:' + ((+f.weight | 0) || 400) + ';font-display:swap;src:url("data:font/woff2;base64,' + String(fonts.files[f.file]).replace(/[^A-Za-z0-9+/=]/g, '') +
        '") format("woff2");unicode-range:' + String(f.range || 'U+0-10FFFF').replace(/[^Uu+0-9A-Fa-f?,\- ]/g, '') + '}';
    }).join('\n') + '\n';
  };

  // ---------- the page ----------
  // The offline page as parts: the fonts first (and the flag that keeps the head off Google Fonts),
  // the shell's head, the styles, the shell's body, the documents, then the app's script.
  function page(src, fontsHead, data) {
    return ['<!doctype html>\n<html lang="en-GB">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n',
      fontsHead || '', src.head, '\n<style id="mu-css">', src.css, '</style>\n</head>\n<body>\n', src.body, '\n']
      .concat(data, ['\n<script id="mu-js">', src.js, '</script>\n</body>\n</html>\n']);
  }
  var FLAG = '<script>window.muLocalFonts = 1;</script>\n';
  function headOf(pack) { var head = {}; Object.keys(pack).forEach(function (k) { if (k !== 'docs') head[k] = pack[k]; }); return head; }
  // One file (the phone's copy) as Blob parts, one part per document so no single huge string is
  // built: the documents as JSON in #mu-offline, the fonts inline.
  O.parts = function (pack, src, fonts) {
    var css = O.fontCss(fonts);
    var data = ['<script type="application/json" id="mu-offline">', safe(JSON.stringify(headOf(pack))).replace(/\}$/, ',"docs":{')];
    Object.keys(pack.docs).forEach(function (p, i) { data.push((i ? ',' : '') + JSON.stringify(p) + ':' + safe(JSON.stringify(pack.docs[p]))); });
    data.push('}}</script>');
    return page(src, css ? FLAG + '<style id="mu-fonts">' + css + '</style>\n' : '', data);
  };

  // ---------- an offline folder (the laptop's copy, saved as a zip) ----------
  // Dan, 12 Dec: "write all the data for our app to a folder on my computer that works completely
  // offline". The folder: My University.html (the app), Read me.txt, data/library.js (shelves,
  // course pictures, every course's front page), data/courses/<course>.js (its lessons, guides,
  // research, case file, formula sheet), data/you.js (Dan's own progress, reviews, dossiers and
  // answers), fonts/fonts.css and fonts/OFL.txt. Each data file is a plain script that adds its
  // documents to window.muOffline, which 05-offline.js reads: a script from a file works in every
  // browser, where reading a file's JSON does not.
  O.PAGE = 'My University.html';
  function jsText(s) { return s.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'); }
  // -> [{name, data: string}] in the order they go into the zip. Pure.
  O.folderFiles = function (pack, src, fonts, when) {
    var groups = { 'data/library.js': [], 'data/you.js': [] }, courses = [];
    Object.keys(pack.docs).sort().forEach(function (p) {
      var m = /^topics\/([^/]+)\/./.exec(p);
      if (p.indexOf('data/users/') === 0) groups['data/you.js'].push(p);
      else if (m) {
        var f = 'data/courses/' + m[1].replace(/[^A-Za-z0-9_-]/g, '_') + '.js';
        if (!groups[f]) { groups[f] = []; courses.push(f); }
        groups[f].push(p);
      } else groups['data/library.js'].push(p);
    });
    var order = ['data/library.js'].concat(courses, ['data/you.js']);
    var css = O.fontCss(fonts);
    var data = ['<script>window.muOffline = { head: ' + safe(JSON.stringify(headOf(pack))) + ', want: ' + safe(JSON.stringify(order)) +
      ', got: [], docs: {}, add: function (file, docs) { this.got.push(file); Object.keys(docs).forEach(function (k) { this.docs[k] = docs[k]; }, this); } };</script>\n']
      .concat(order.map(function (f) { return '<script src="' + f + '"></script>\n'; }));
    var files = [
      { name: 'Read me.txt', data: O.readMe(pack, !!css, when) },
      { name: O.PAGE, data: page(src, css ? FLAG + '<link rel="stylesheet" href="fonts/fonts.css">\n' : '', data).join('') },
    ];
    order.forEach(function (f) {
      files.push({ name: f, data: '// My University offline copy: ' + f + '\nmuOffline.add(' + JSON.stringify(f) + ', {\n' +
        groups[f].map(function (p) { return JSON.stringify(p) + ': ' + jsText(JSON.stringify(pack.docs[p])); }).join(',\n') + '\n});\n' });
    });
    if (css) {
      files.push({ name: 'fonts/fonts.css', data: '/* The app\'s fonts, for this offline copy (licence: OFL.txt beside this file). */\n' + css });
      files.push({ name: 'fonts/OFL.txt', data: fonts.licence || 'SIL Open Font License, Version 1.1\n' });
    }
    return files;
  };
  // The folder's read-me, in Windows line endings so any editor shows it as lines. Pure.
  O.readMe = function (pack, fonts, when) {
    var made = longDate(pack.madeAt || when || '');
    var lines = [
      'My University: your offline copy',
      'Made' + (made ? ' ' + made : '') + ', with ' + plural(pack.courses || 0, 'course', 'courses') + ' and your progress.',
      '',
      'To open it',
      'Open "' + O.PAGE + '" in Chrome, Edge, Firefox or Safari. No internet needed.',
      'Keep the folder together: the page reads the data' + (fonts ? ' and fonts folders' : ' folder') + ' beside it.',
      '',
      'What works here',
      'Every course, lesson, interactive, practice problem, guide and review.',
      'Anything Claude writes or marks needs the live app: Ask Claude, research, course pictures and new courses.',
      '',
      'Your progress',
      'What you study here is kept in this browser on this computer, so use the same browser each time.',
      'To take it back to the live app: in this copy, open Settings and choose Save my progress.',
      'Then, in the live app, open Settings and choose Bring in offline progress.',
      'A newer copy starts from the live app, so bring your progress in before you save a new one.',
    ];
    if (fonts) lines.push('', 'Fonts', 'Atkinson Hyperlegible, Barlow, Barlow Semi Condensed and JetBrains Mono, under the SIL Open Font License (fonts/OFL.txt).');
    return lines.join('\r\n') + '\r\n';
  };

  // ---------- zip ----------
  var CRC = null;
  function crc32(bytes) {
    if (!CRC) {
      CRC = new Uint32Array(256);
      for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = CRC[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  O.crc32 = crc32;
  // A zip of [{name, data: string | Uint8Array}] as parts for a Blob: stored, not compressed (the
  // copy stays as it is, and the page has nothing to inflate); names in UTF-8 (flag bit 11);
  // under 4 GB and 65535 files, so no zip64. Pure (TextEncoder only), so Node tests run it.
  O.zip = function (files, when) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    var d = when instanceof Date && !isNaN(when) ? when : new Date();
    var time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    var date = ((Math.min(Math.max(d.getFullYear(), 1980), 2107) - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, time, true); lh.setUint16(12, date, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, time, true); ch.setUint16(14, date, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var size = central.reduce(function (n, p) { return n + p.length; }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, size, true); end.setUint32(16, offset, true);
    return parts.concat(central, [new Uint8Array(end.buffer)]);
  };
  // This page's own source: the shell from the build, the styles and script from the page itself.
  O.source = function () {
    var css = document.getElementById('mu-css'), js = document.getElementById('mu-js'), shell = U.SHELL;
    if (!css || !js || !isObj(shell)) throw { code: 'unavailable', message: 'The app could not read its own page to copy it.' };
    return { head: shell.head, body: shell.body, css: css.textContent, js: js.textContent };
  };
  O.filename = function () { return 'my-university-offline-' + U.today() + '.html'; };
  O.folderName = function () { return 'my-university-offline-' + U.today() + '.zip'; };
  // -> {courses, docs, bytes}; rejects as downloads.save does ('declined' when Dan says no).
  O.save = function (onStep) {
    var dl = U.rt.downloads;
    if (!dl) return Promise.reject({ code: 'unavailable', message: 'Saving files is not available here.' });
    var src;
    try { src = O.source(); } catch (e) { return Promise.reject(e); }
    return Promise.all([O.gather(onStep), O.gatherFonts()]).then(function (r) {
      var pack = r[0], blob = new Blob(O.parts(pack, src, r[1]), { type: 'text/html' });
      var n = Object.keys(pack.docs).length;
      return Promise.resolve(dl.save({ filename: O.filename(), data: blob })).then(function () { return { courses: pack.courses, docs: n, bytes: blob.size }; });
    });
  };
  // The folder, as a zip -> {courses, files, bytes}.
  O.saveFolder = function (onStep) {
    var dl = U.rt.downloads;
    if (!dl) return Promise.reject({ code: 'unavailable', message: 'Saving files is not available here.' });
    var src;
    try { src = O.source(); } catch (e) { return Promise.reject(e); }
    return Promise.all([O.gather(onStep), O.gatherFonts()]).then(function (r) {
      var files = O.folderFiles(r[0], src, r[1], new Date()), blob = new Blob(O.zip(files), { type: 'application/zip' });
      return Promise.resolve(dl.save({ filename: O.folderName(), data: blob })).then(function () { return { courses: r[0].courses, files: files.length, bytes: blob.size }; });
    });
  };

  // ---------- Bring in offline progress ----------
  O.read = function (file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { try { res(JSON.parse(String(fr.result))); } catch (e) { rej({ code: 'bad_file', message: 'That file is not progress from an offline copy.' }); } };
      fr.onerror = function () { rej({ code: 'bad_file', message: 'That file could not be read.' }); };
      fr.readAsText(file);
    });
  };
  var CARDS = /\/profile\/cards\/[^/]+$/;
  // What one changed document becomes in the db: {action:'set', data} | {action:'delete'} |
  // {action:'keep'} (nothing to do) | {action:'skip', why}. Pure: live is the db's copy now.
  O.plan = function (path, entry, live) {
    var base = entry.base == null ? undefined : entry.base, off = entry.data == null ? undefined : entry.data;
    live = live == null ? undefined : live;
    if (base !== undefined && live === undefined) return { action: 'skip', why: 'gone' };   // deleted here since: stays deleted
    if (same(off, base) || same(off, live)) return { action: 'keep' };
    if (off === undefined) return same(live, base) ? { action: 'delete' } : { action: 'skip', why: 'both' };
    var both = live !== undefined && !same(live, base), next;
    if (CARDS.test(path)) next = O.mergeCards(base, live, off);
    else {
      var offAt = String(off.updatedAt || entry.at || ''), liveAt = String((live && live.updatedAt) || '');
      next = O.merge3(base, live, off, offAt >= liveAt);
    }
    if (same(next, live)) return { action: 'keep' };
    return { action: 'set', data: next, both: both };
  };
  // Merge a "Save my progress" file into the db -> {applied, kept, both, left}. Only Dan's own
  // documents come in; changes to the courses themselves (shared documents) are left out and counted.
  O.bringIn = function (prog) {
    var db = U.rt.db, uid = U.rt.uid;
    if (!db || !uid) return Promise.reject({ code: 'unavailable', message: 'Your saved work has not loaded yet. Try again in a moment.' });
    if (!isObj(prog) || prog.kind !== 'offline-progress' || !isObj(prog.docs)) return Promise.reject({ code: 'bad_file', message: 'That file is not progress from an offline copy.' });
    if (prog.uid && prog.uid !== uid) return Promise.reject({ code: 'bad_file', message: 'That progress belongs to a different account.' });
    var mine = 'data/users/' + uid + '/', out = { applied: 0, kept: 0, both: 0, left: 0 };
    var paths = Object.keys(prog.docs);
    return paths.reduce(function (p, path) {
      return p.then(function () {
        var entry = prog.docs[path];
        if (path.indexOf(mine) !== 0 || !isObj(entry) || path.split('/').length % 2) { out.left++; return; }
        return db.doc(path).get().then(function (s) {
          var plan = O.plan(path, entry, s && s.exists ? U.clone(s.data()) : null);
          if (plan.action === 'set') { out.applied++; if (plan.both) out.both++; return U.store.setDoc(path, plan.data); }
          if (plan.action === 'delete') { out.applied++; return U.store.deleteDoc ? U.store.deleteDoc(path) : db.doc(path).delete(); }
          out.kept++;
        });
      });
    }, Promise.resolve()).then(function () { return U.store.flush ? Promise.resolve(U.store.flush()).catch(function () {}) : null; }).then(function () { return out; });
  };

  // ---------- Settings ----------
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function mb(bytes) { return bytes >= 1048576 ? (bytes / 1048576).toFixed(bytes >= 10485760 ? 0 : 1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB'; }
  function longDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear();
  }
  O.longDate = longDate;
  // Settings' "Offline copy" group: in the live app, save a copy and bring progress in; in an
  // offline copy, what it is and "Save my progress".
  O.settingsGroup = function (group) {
    var h = U.h;
    if (U.offline) {
      var made = longDate(U.offline.madeAt), n = U.offline.changes();
      var saveBtn = h('button', { class: 'btn small', type: 'button', on: { click: function () {
        U.saveFile('my-university-progress-' + U.today() + '.json', JSON.stringify(U.offline.progress()), 'application/json').then(function (ok) {
          if (ok) U.toast('Progress saved. Bring it into the live app from Settings when you are back online.', { kind: 'good' });
        });
      } } }, 'Save my progress');
      var lines = [
        h('p', { class: 'set-offline-made' }, 'This is your offline copy' + (made ? ', made ' + made : '') + '. ' + (n ? plural(n, 'thing has', 'things have') + ' changed since.' : 'Nothing has changed since.')),
        h('p', { class: 'muted small' }, 'Lessons, interactives, puzzles, guides and reviews all work here. Anything Claude writes or marks needs the live app.'),
      ];
      if (!U.offline.persistent()) lines.push(h('p', { class: 'set-offline-warn small' }, 'This device is not keeping your progress between visits. Save it before you close the page.'));
      lines.push(saveBtn);
      return group('Offline copy', lines, 'Save your progress, then bring it into the live app when you have signal again.');
    }
    if (!U.rt.db || !U.rt.uid) return null;
    // One button at a time: both gather every course.
    var busy = false;
    function saver(label, cls, run, done) {
      var btn = h('button', { class: 'btn small' + (cls ? ' ' + cls : ''), type: 'button' }, label);
      btn.addEventListener('click', function () {
        if (busy) return;
        busy = true; btn.disabled = true; btn.textContent = 'Gathering your courses…';
        run(function (n, of) { btn.textContent = 'Gathering ' + n + ' of ' + of + '…'; }).then(done, function (e) {
          if (!e || (e.code !== 'declined' && e.code !== 'cancelled')) U.toast('Could not save the offline copy: ' + U.errText(e), { kind: 'bad' });
        }).then(function () { busy = false; btn.disabled = false; btn.textContent = label; });
      });
      return btn;
    }
    var folderBtn = saver('Save an offline folder', '', O.saveFolder, function (r) {
      U.toast('Offline folder saved: ' + plural(r.courses, 'course', 'courses') + ', ' + mb(r.bytes) + '. Unzip it, then open ' + O.PAGE + '.', { kind: 'good', ms: 9000 });
    });
    var copyBtn = saver('Save one file', 'secondary', O.save, function (r) {
      U.toast('Offline copy saved: ' + plural(r.courses, 'course', 'courses') + ', ' + mb(r.bytes) + '. Open it in Chrome on your phone or laptop.', { kind: 'good' });
    });
    var file = h('input', { type: 'file', accept: '.json,application/json', class: 'visually-hidden', tabindex: '-1', 'aria-hidden': 'true' });
    var inBtn = h('button', { class: 'btn secondary small', type: 'button', on: { click: function () { file.value = ''; file.click(); } } }, 'Bring in offline progress');
    file.addEventListener('change', function () {
      var f = file.files && file.files[0];
      if (!f) return;
      inBtn.disabled = true; inBtn.textContent = 'Bringing it in…';
      O.read(f).then(O.bringIn).then(function (r) {
        var msg = r.applied ? 'Brought in ' + plural(r.applied, 'change', 'changes') + ' from your offline copy.' : 'Nothing new to bring in: this progress is already here.';
        if (r.both) msg += ' ' + (r.both === 1 ? 'One record had changed in both places, and both sets of changes were kept.' : r.both + ' records had changed in both places, and both sets of changes were kept.');
        if (r.left) msg += ' ' + plural(r.left, 'change', 'changes') + ' to the courses themselves stayed in the copy.';
        U.toast(msg, { kind: 'good' });
      }, function (e) { U.toast('Could not bring the progress in: ' + U.errText(e), { kind: 'bad' }); }).then(function () {
        inBtn.disabled = false; inBtn.textContent = 'Bring in offline progress';
      });
    });
    return group('Offline copy', h('div', { class: 'set-offline-btns' }, folderBtn, copyBtn, inBtn, file),
      'Every course and your progress, to study with no signal. The folder is for your laptop: a zip to unzip, then open ' + O.PAGE + '. One file suits your phone. When you are back online, bring your progress in here.');
  };
  // An offline copy on a device that will not keep its changes says so once, as it opens.
  // A folder whose data files did not all load says so once, as it opens.
  U.on('offline-missing', function (files) {
    U.toast('Part of this offline copy did not load (' + plural((files || []).length, 'file', 'files') + '). Keep the data folder beside ' + O.PAGE + '.', { kind: 'bad', ms: 12000 });
  });
  U.on('offline-unsaved', function () {
    U.toast('This device will not keep your progress in this copy. Save it from Settings (Aa) before you close the page.', { kind: 'bad', ms: 12000 });
  });
  return O;
})();
