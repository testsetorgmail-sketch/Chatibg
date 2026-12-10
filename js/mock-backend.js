/* Backend lokal untuk mode mandiri (tanpa server).
   Data disimpan di localStorage dan disinkronkan antar tab lewat BroadcastChannel.
   Profil terikat ke perangkat/browser lewat localStorage.
   Untuk multi-perangkat, ganti file ini dengan backend sungguhan (Firebase, Supabase, WebSocket, dll)
   yang menyediakan antarmuka yang sama: claude.use('db') dan claude.use('user'). */
(function () {
  if (window.claude) return;
  var KEY = 'rafchat_db_v1';
  var bc = 'BroadcastChannel' in window ? new BroadcastChannel('rafchat') : null;
  var subs = new Set();
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); if (bc) bc.postMessage(1); notify(); }
  function notify() { subs.forEach(function (f) { f(); }); }
  if (bc) bc.onmessage = notify;
  window.addEventListener('storage', function (e) { if (e.key === KEY) notify(); });

  function snap(name, o) {
    var d = load()[name] || {};
    var docs = Object.keys(d).map(function (id) { return { id: id, data: function () { return d[id]; } }; });
    if (o.ord) docs.sort(function (a, b) { return (a.data()[o.ord.f] - b.data()[o.ord.f]) * (o.ord.d === 'desc' ? -1 : 1); });
    if (o.lim) docs = docs.slice(0, o.lim);
    return { docs: docs };
  }
  function coll(name, o) {
    o = o || {};
    return {
      orderBy: function (f, d) { return coll(name, Object.assign({}, o, { ord: { f: f, d: d } })); },
      limit: function (n) { return coll(name, Object.assign({}, o, { lim: n })); },
      onSnapshot: function (next) {
        var run = function () { next(snap(name, o)); };
        subs.add(run); setTimeout(run, 0);
        return function () { subs.delete(run); };
      },
      add: function (v) {
        var d = load(); d[name] = d[name] || {};
        d[name][Date.now().toString(36) + Math.random().toString(36).slice(2, 6)] = v;
        save(d); return Promise.resolve();
      }
    };
  }
  var db = {
    collection: coll,
    doc: function (path) {
      var p = path.split('/');
      return { set: function (v) { var d = load(); (d[p[0]] = d[p[0]] || {})[p[1]] = v; save(d); return Promise.resolve(); } };
    }
  };
  // ID perangkat disimpan permanen di localStorage, jadi profil tetap ada setelah tab/browser ditutup.
  // Untuk menguji banyak pengguna di satu browser, tambahkan ?akun=2 (atau nama lain) di URL.
  var tag = new URLSearchParams(location.search).get('akun') || '';
  var uidKey = 'rafchat_uid' + tag;
  var uid = localStorage.getItem(uidKey);
  if (!uid) { uid = 'u' + Math.random().toString(36).slice(2, 10); localStorage.setItem(uidKey, uid); }
  window.claude = {
    use: function (n) {
      return Promise.resolve(n === 'db' ? db : n === 'user' ? { id: function () { return Promise.resolve(uid); } } : null);
    }
  };
})();
