// Offline copy, the file side (Dan, 6 Dec: "Turn this into an offline ready file as well as being
// online"). A page saved by Settings' "Save an offline copy" (78-offline.js) carries every document
// the app reads, as JSON in <script type="application/json" id="mu-offline"> placed before the
// app's script; the page of an offline folder ("Save an offline folder", a zip) loads the same
// documents from data/*.js beside it into window.muOffline first. Opened from a file there is no claude.ai viewer and so no window.claude, and this
// file stands in for the runtime before 10-runtime.js asks for it:
//   - db and user answer from the snapshot, with the same contract as the platform's (documents
//     frozen on delivery, even/odd paths, set/update/delete, queries, onSnapshot);
//   - every change is kept on the device (IndexedDB 'mu-offline', keyed by the copy's id) and laid
//     over the snapshot the next time the file opens; where the device will not keep it,
//     U.offline.persistent() is false and the app says so;
//   - downloads save through the browser;
//   - sample, mcp and permissions answer null, so whatever needs Claude stays hidden or says so.
// U.offline describes the copy (null in the live app): copy, madeAt, build, ready (a promise),
// persistent(), changes() and progress() (the file "Save my progress" writes, which the live
// app's "Bring in offline progress" merges: 78-offline.js). Contract: docs/ARCHITECTURE.md section 13.
U.offline = null;
(function () {
  if (typeof document === 'undefined' || typeof document.getElementById !== 'function' || typeof window === 'undefined') return;
  // One file carries its documents in #mu-offline; a folder's page loads them from data/*.js
  // beside it, each file adding its share to window.muOffline (78-offline.js writes both).
  var el = document.getElementById('mu-offline'), folder = window.muOffline;
  if ((!el && !folder) || window.claude) return;
  var pack, missing = [];
  if (el) {
    try { pack = JSON.parse(el.textContent); } catch (e) { console.error('offline copy: data unreadable', e); return; }
    el.textContent = '';
  } else {
    if (!folder || typeof folder !== 'object' || !folder.head || !folder.docs) return;
    pack = Object.assign({}, folder.head, { docs: folder.docs });
    var got = Array.isArray(folder.got) ? folder.got : [];
    missing = (Array.isArray(folder.want) ? folder.want : []).filter(function (f) { return got.indexOf(f) < 0; });
    try { delete window.muOffline; } catch (e) { window.muOffline = undefined; }
  }
  if (!pack || pack.kind !== 'offline' || !pack.docs || typeof pack.docs !== 'object') return;

  var MAX_DOC = 256 * 1024;
  var base = new Map(), store = new Map(), changed = new Map();
  Object.keys(pack.docs).forEach(function (p) { base.set(p, pack.docs[p]); store.set(p, pack.docs[p]); });
  pack.docs = null;
  var copy = String(pack.copy || pack.madeAt || 'copy'), KEYP = copy + '|';
  var uid = String(pack.uid || 'u_offline');

  function err(code, message) { return { code: code, message: message || code }; }
  function later(fn) { setTimeout(fn, 0); }
  function clone(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function deepFreeze(o) {
    if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.keys(o).forEach(function (k) { deepFreeze(o[k]); }); }
    return o;
  }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function checkPath(path, docPath) {
    if (typeof path !== 'string' || !path) throw new TypeError('path must be a non-empty string');
    var n = path.split('/').length;
    if (docPath ? n % 2 : !(n % 2)) throw new TypeError((docPath ? 'document' : 'collection') + ' path has the wrong number of segments: ' + path);
  }
  function checkBody(data) {
    if (!isObj(data)) return err('invalid_argument', 'document body must be a plain object');
    var json;
    try { json = JSON.stringify(data); } catch (e) { return err('invalid_argument', 'body is not JSON'); }
    if (json.length > MAX_DOC) return err('invalid_argument', 'document over 256 KiB');
    return null;
  }
  function parentOf(p) { var s = p.split('/'); s.pop(); return s.join('/'); }
  function idOf(p) { var s = p.split('/'); return s[s.length - 1]; }
  var META = { fromCache: true, hasPendingWrites: false };
  function snap(path) {
    var has = store.has(path), frozen = has ? deepFreeze(clone(store.get(path))) : undefined;
    return { id: idOf(path), ref: null, exists: has, data: function () { return frozen; }, metadata: META };
  }

  // ---- kept on the device ----
  var idb = null, warned = false;
  function noSave() {
    idb = null;
    if (warned) return;
    warned = true;
    if (U.emit) U.emit('offline-unsaved');
  }
  var opened = new Promise(function (resolve) {
    var done = false, timer = setTimeout(function () { finish(null); }, 4000); // a device that never answers keeps nothing
    function finish(v) { if (!done) { done = true; clearTimeout(timer); resolve(v); } }
    try {
      var req = window.indexedDB.open('mu-offline', 1);
      req.onupgradeneeded = function () { req.result.createObjectStore('changes'); };
      req.onsuccess = function () { finish(req.result); };
      req.onerror = req.onblocked = function () { finish(null); };
    } catch (e) { finish(null); }
  }).then(function (db) {
    if (!db) return;
    return new Promise(function (resolve) {
      try {
        var tx = db.transaction('changes', 'readonly');
        var cur = tx.objectStore('changes').openCursor(window.IDBKeyRange.bound(KEYP, KEYP + '￿'));
        cur.onsuccess = function () {
          var c = cur.result;
          if (!c) return;
          var v = c.value;
          if (v && typeof v.path === 'string') {
            if (v.data == null) store.delete(v.path); else store.set(v.path, v.data);
            changed.set(v.path, v.at || 0);
          }
          c.continue();
        };
        tx.oncomplete = function () { idb = db; resolve(); };
        tx.onerror = tx.onabort = function () { resolve(); };
      } catch (e) { resolve(); }
    });
  }).catch(function () {}).then(function () { if (!idb) noSave(); });

  var saving = Promise.resolve();
  function keep(path) {
    var at = Date.now();
    changed.set(path, at);
    if (!idb) return;
    var rec = { path: path, data: store.has(path) ? store.get(path) : null, at: at };
    saving = saving.then(function () {
      return new Promise(function (resolve) {
        try {
          var tx = idb.transaction('changes', 'readwrite');
          tx.objectStore('changes').put(rec, KEYP + path);
          tx.oncomplete = resolve;
          tx.onerror = tx.onabort = function () { noSave(); resolve(); };
        } catch (e) { noSave(); resolve(); }
      });
    });
  }

  // ---- the db namespace ----
  var docListeners = new Map(), queryListeners = new Set();
  function getField(obj, field) { return field.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj); }
  function matches(data, where) {
    return where.every(function (w) {
      var v = getField(data, w[0]), op = w[1], x = w[2];
      switch (op) {
        case '==': return v === x;
        case '!=': return v !== x;
        case '<': return v < x;
        case '<=': return v <= x;
        case '>': return v > x;
        case '>=': return v >= x;
        case 'in': return Array.isArray(x) && x.indexOf(v) >= 0;
        case 'not-in': return Array.isArray(x) && x.indexOf(v) < 0;
        case 'array-contains': return Array.isArray(v) && v.indexOf(x) >= 0;
        default: throw new TypeError('unknown operator ' + op);
      }
    });
  }
  function runQuery(collection, q) {
    var paths = [];
    store.forEach(function (data, path) { if (parentOf(path) === collection && matches(data, q.where)) paths.push(path); });
    paths.sort(function (a, b) {
      if (q.order) {
        var av = getField(store.get(a), q.order.field), bv = getField(store.get(b), q.order.field);
        if (av === undefined && bv !== undefined) return 1;
        if (bv === undefined && av !== undefined) return -1;
        if (av < bv) return q.order.dir === 'desc' ? 1 : -1;
        if (av > bv) return q.order.dir === 'desc' ? -1 : 1;
      }
      return idOf(a) < idOf(b) ? -1 : idOf(a) > idOf(b) ? 1 : 0;
    });
    if (q.limit) paths = paths.slice(0, q.limit);
    var list = paths.map(snap);
    return { docs: list, size: list.length, empty: !list.length, metadata: META,
      docChanges: function () { return list.map(function (d, i) { return { type: 'added', doc: d, oldIndex: -1, newIndex: i }; }); } };
  }
  function notify(path) {
    var set = docListeners.get(path);
    if (set) set.forEach(function (fn) { later(function () { if (set.has(fn)) fn(snap(path)); }); });
    var coll = parentOf(path);
    queryListeners.forEach(function (l) { if (l.collection === coll) later(function () { if (queryListeners.has(l)) l.next(runQuery(l.collection, l.query)); }); });
  }
  function write(path, data) { if (data == null) store.delete(path); else store.set(path, data); keep(path); notify(path); }
  function merge(target, src) {
    Object.keys(src).forEach(function (k) {
      var v = src[k];
      if (isObj(v) && isObj(target[k])) merge(target[k], v);
      else target[k] = clone(v);
    });
    return target;
  }
  function docRef(path) {
    checkPath(path, true);
    return {
      id: idOf(path), path: path,
      get: function () { return new Promise(function (res) { later(function () { res(snap(path)); }); }); },
      set: function (data) {
        return new Promise(function (res, rej) {
          var e = checkBody(data);
          later(function () { if (e) return rej(e); write(path, clone(data)); res(); });
        });
      },
      update: function (data) {
        return new Promise(function (res, rej) {
          var e = checkBody(data);
          later(function () {
            if (e) return rej(e);
            if (!store.has(path)) return rej(err('invalid_argument', 'update on a missing document: ' + path));
            var next = merge(clone(store.get(path)), data), e2 = checkBody(next);
            if (e2) return rej(e2);
            write(path, next); res();
          });
        });
      },
      delete: function () { return new Promise(function (res) { later(function () { if (store.has(path)) write(path, null); res(); }); }); },
      acquire: function () { return Promise.resolve({ acquired: true, expiresAt: Date.now() + 60000 }); },
      onSnapshot: function (next) {
        var set = docListeners.get(path) || new Set();
        docListeners.set(path, set);
        set.add(next);
        later(function () { if (set.has(next)) next(snap(path)); });
        return function () { set.delete(next); };
      },
      collection: function (sub) { return collRef(path + '/' + sub); },
    };
  }
  function makeQuery(collection, q) {
    return {
      where: function (f, op, v) { return makeQuery(collection, { where: q.where.concat([[f, op, v]]), order: q.order, limit: q.limit }); },
      orderBy: function (f, dir) { return makeQuery(collection, { where: q.where, order: { field: f, dir: dir || 'asc' }, limit: q.limit }); },
      limit: function (n) { return makeQuery(collection, { where: q.where, order: q.order, limit: n }); },
      get: function () { return new Promise(function (res) { later(function () { res(runQuery(collection, q)); }); }); },
      onSnapshot: function (next) {
        var l = { collection: collection, query: q, next: next };
        queryListeners.add(l);
        later(function () { if (queryListeners.has(l)) next(runQuery(collection, q)); });
        return function () { queryListeners.delete(l); };
      },
    };
  }
  function collRef(path) {
    checkPath(path, false);
    var q = makeQuery(path, { where: [], order: null, limit: null });
    q.path = path;
    q.doc = function (id) { return docRef(path + '/' + (id || ('off' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)))); };
    q.add = function (data) { var r = q.doc(); return r.set(data).then(function () { return r; }); };
    return q;
  }
  var db = Object.freeze({ doc: docRef, collection: collRef });

  var me = { id: uid, name: 'Dan', guest: false };
  var user = Object.freeze({
    id: function () { return Promise.resolve(uid); },
    me: function () { return Promise.resolve(me); },
    isOwner: function () { return Promise.resolve(true); },
    canEdit: function () { return Promise.resolve(true); },
    can: function () { return Promise.resolve(true); },
    profiles: function (ids) { var o = {}; (ids || []).forEach(function (i) { o[i] = { id: i, name: i === uid ? 'Dan' : '', guest: false }; }); return Promise.resolve(o); },
  });

  // The browser's own download, from a link the page clicks (outside the viewer nothing blocks it).
  var downloads = Object.freeze({
    save: function (o) {
      return new Promise(function (res, rej) {
        if (!o || typeof o.filename !== 'string' || o.data == null) return rej(err('bad_request', 'nothing to save'));
        try {
          var blob = o.data instanceof Blob ? o.data : new Blob([o.data]);
          var url = URL.createObjectURL(blob), a = document.createElement('a');
          a.href = url; a.download = o.filename; a.rel = 'noopener'; a.style.display = 'none';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
          res({ status: 'saved' });
        } catch (e) { rej(err('unavailable', 'This browser would not save the file.')); }
      });
    },
  });

  var namespaces = { db: db, user: user, downloads: downloads };
  window.claude = Object.freeze({
    use: function (name) { return opened.then(function () { return namespaces[name] || null; }); },
  });

  // A folder whose data files did not all load (moved apart, or one deleted) says so once.
  if (missing.length) opened.then(function () { if (U.emit) U.emit('offline-missing', missing); });

  U.offline = {
    copy: copy, madeAt: pack.madeAt || null, build: pack.build || '', uid: uid,
    folder: !el, missing: missing,
    ready: opened,
    persistent: function () { return !!idb; },
    changes: function () { return changed.size; },
    // Everything changed in this copy since it was made, for the live app's "Bring in offline
    // progress": each changed document as it is now (null: deleted) beside the copy's own
    // version of it (base, null when it was new here), so the live app can tell which side changed.
    progress: function () {
      var docs = {};
      changed.forEach(function (at, path) {
        docs[path] = { data: store.has(path) ? clone(store.get(path)) : null, base: base.has(path) ? clone(base.get(path)) : null, at: new Date(at || Date.now()).toISOString() };
      });
      return { app: 'My University', kind: 'offline-progress', v: 1, copy: copy, madeAt: pack.madeAt || null, uid: uid, savedAt: new Date().toISOString(), docs: docs };
    },
  };
})();
