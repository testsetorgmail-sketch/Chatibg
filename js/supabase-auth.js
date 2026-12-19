/* Login Google lewat Supabase Auth.
   Data chat tetap di Firebase (Firestore), jadi sesi Supabase "dijembatani" ke akun Firebase lewat
   /api/auth-bridge (lihat api/auth-bridge.js). Alurnya:
     1. Tombol Google -> SBAUTH.start() -> halaman Google (redirect) -> kembali ke aplikasi.
     2. Saat halaman dimuat ulang, SBAUTH.ready menukar sesi Supabase menjadi:
        - "linked"  : akun Firebase perangkat ini diikat ke email Google (uid & profil tetap), atau
        - "exists"/"created": masuk ke akun Firebase yang sudah terikat email itu (signInWithCustomToken). */
(function () {
  var cfg = window.SUPABASE_CONFIG || {};
  cfg.url = String(cfg.url || '').trim().replace(/\/+$/, '');
  cfg.anonKey = String(cfg.anonKey || '').trim();
  var INTENT = 'rc_sb_intent', LINKED = 'rc_g', DONE = 'rc_sb_done', NOTICE = 'rc_sb_notice';
  var configured = !!(cfg.url && cfg.anonKey && !/ISI_/.test(cfg.url + cfg.anonKey));
  var sb = null;
  try {
    if (configured && window.supabase && window.supabase.createClient) {
      sb = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'rc_sb_auth' }
      });
    }
  } catch (e) { sb = null; }

  var DEBUG = true;   // sementara: tampilkan tahap login lewat alert. Ubah ke false bila sudah beres.
  function dbg(m) { if (DEBUG) { try { alert('[debug login] ' + m); } catch (e) {} } }
  function mkErr(msg, code) { var e = new Error(msg); e.code = code; return e; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function readIntent() {
    try {
      var i = JSON.parse(lsGet(INTENT) || 'null');
      return i && i.mode && Date.now() - (i.t || 0) < 15 * 60 * 1000 ? i : null;
    } catch (e) { return null; }
  }
  function urlError() {
    var s = location.search + '&' + location.hash.replace(/^#/, '');
    return /(^|[?&])error(_code|_description)?=/.test(s);
  }
  function cleanUrl() {
    try {
      var u = new URL(location.href);
      ['code', 'error', 'error_code', 'error_description'].forEach(function (k) { u.searchParams.delete(k); });
      if (/access_token|error=|refresh_token/.test(location.hash)) u.hash = '';
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
  }
  function fbUser() { try { return firebase.auth().currentUser; } catch (e) { return null; } }
  function setLinked(uid, email, name) { lsSet(LINKED, JSON.stringify({ uid: uid, email: email || '', name: name || '' })); }

  var BRIDGE_MSG = {
    'email_conflict': 'Email Google ini sudah dipakai akun lain (mis. Facebook). Masuk dengan cara itu dulu',
    'already-linked': 'Akun ini sudah terhubung dengan Google lain',
    'not-google': 'Login Google tidak valid, coba lagi',
    'bad-token': 'Sesi login kedaluwarsa, coba lagi',
    'server-config': 'Server login belum dikonfigurasi (cek environment variable di Vercel)'
  };

  async function bridge(sbToken, mode) {
    var cu = fbUser();
    if (!cu) throw mkErr('Belum masuk', 'no-user');
    var fbToken = await cu.getIdToken();
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var to = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : 0;
    var r;
    try {
      r = await fetch(cfg.bridgeUrl || '/api/auth-bridge', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fbToken: fbToken, sbToken: sbToken, mode: mode }),
        signal: ctl ? ctl.signal : undefined
      });
    } finally { if (to) clearTimeout(to); }
    var j = {};
    try { j = await r.json(); } catch (e) {}
    if (!r.ok) throw mkErr(BRIDGE_MSG[j.code] || j.error || ('Server error ' + r.status), j.code || 'bridge-failed');
    return j;
  }

  var api = {
    configured: configured && !!sb,
    notice: '',
    ready: null,
    /* Akun yang sudah ditautkan (sinkron): {email, displayName} atau null */
    linked: function () {
      try {
        var u = fbUser(), g = JSON.parse(lsGet(LINKED) || 'null');
        if (u && g && g.uid === u.uid) return { email: g.email, displayName: g.name, providerId: 'google.com' };
      } catch (e) {}
      return null;
    },
    /* mode: 'link' (ikat ke akun ini) | 'signin' (pindah / tambah akun).
       Utama: login lewat POPUP (jalan di dalam APK/WebView). Bila popup diblokir: cadangan redirect satu halaman. */
    start: async function (mode, opts) {
      if (!sb) throw mkErr('Supabase belum dikonfigurasi', 'sb-not-configured');
      opts = opts || {};
      var intent = { mode: mode, ask: !!opts.ask, t: Date.now() };
      lsSet(INTENT, JSON.stringify(intent));
      var q = { prompt: 'select_account' };
      if (opts.email) q.login_hint = opts.email;
      // Popup dibuka SINKRON dengan URL final (seperti popup Firebase) supaya APK/WebView menganggapnya klik pengguna.
      // Alur implicit (tanpa PKCE) agar URL bisa dibuat tanpa menunggu. Hasil login dititipkan lewat bridge (relay) dengan
      // kunci rahasia "rid", jadi tetap jalan walau login selesai di Chrome (penyimpanannya terpisah dari APK).
      var rid = randId();
      intent.rid = rid;
      lsSet(INTENT, JSON.stringify(intent));
      var cb = new URL('sb-callback.html', location.href); cb.searchParams.set('rid', rid);
      var popupUrl = cfg.url + '/auth/v1/authorize?' + new URLSearchParams(Object.assign({
        provider: 'google',
        redirect_to: cb.href
      }, q)).toString();
      try { window.open(popupUrl, 'sbgoogle', 'width=480,height=700'); } catch (e) {}
      if (typeof toast === 'function') toast('Selesaikan login Google, lalu kembali ke aplikasi');
      wait(intent);   // tunggu di latar belakang; tombol tetap bisa ditekan lagi
    },
    signOut: async function () {
      lsDel(LINKED); lsDel(INTENT);
      if (sb) { try { await sb.auth.signOut(); } catch (e) {} }
    }
  };

  function randId() {
    var a = new Uint8Array(24);
    try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256); }
    var s = ''; for (var j = 0; j < a.length; j++) s += ('0' + a[j].toString(16)).slice(-2);
    return s;   // 48 karakter hex
  }
  async function relayCall(action, rid) {
    var r = await fetch(cfg.bridgeUrl || '/api/auth-bridge', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: action, rid: rid })
    });
    var j = {}; try { j = await r.json(); } catch (e) {}
    if (!r.ok) throw mkErr(j.error || ('Server error ' + r.status), j.code || 'relay-failed');
    return j;
  }
  function pollRelay(intent) {
    return new Promise(function (resolve) {
      (function tick() {
        if (Date.now() - intent.t > 10 * 60 * 1000) return resolve({ cancel: true });
        relayCall('relay-get', intent.rid).then(function (j) {
          if (j.sbToken) resolve(j); else if (j.error) resolve({ error: true }); else setTimeout(tick, 2000);
        }).catch(function () { setTimeout(tick, 3000); });
      })();
    });
  }
  var polling = '';
  function wait(intent) {
    if (!intent.rid || polling === intent.rid) return;
    polling = intent.rid;
    dbg('menunggu hasil login dari bridge...');
    pollRelay(intent).then(async function (res) {
      polling = '';
      lsDel(INTENT);
      dbg('hasil relay: ' + (res.cancel ? 'kedaluwarsa' : res.error ? 'dibatalkan' : 'token diterima, email ' + res.email));
      if (res.cancel) return;
      if (res.error) { if (typeof toast === 'function') toast('Login Google dibatalkan'); return; }
      await finish(intent, false, true, res);
      var n = api.notice; api.notice = '';
      if (n && typeof toast === 'function') toast(n);
    });
  }

  /* Memproses sesi Supabase -> sesi Firebase. viaPopup: sukses selalu diakhiri reload halaman. */
  async function finish(intent, hadError, viaPopup, relayData) {
    try {
      var sess;
      if (relayData) {
        sess = { access_token: relayData.sbToken, user: { email: relayData.email, user_metadata: { full_name: relayData.name } } };
      } else {
        var s = await sb.auth.getSession();          // menunggu pertukaran ?code= selesai
        sess = s && s.data && s.data.session;
        cleanUrl();
      }
      if (hadError || !sess) { api.notice = hadError ? 'Login Google dibatalkan' : 'Login Google gagal, coba lagi'; return; }
      await window.claude.use('user');                // pastikan Firebase sudah siap
      var meta = (sess.user && sess.user.user_metadata) || {};
      var name = meta.full_name || meta.name || '';
      var res = await bridge(sess.access_token, intent.mode);
      dbg('bridge: ' + res.status);
      var email = res.email || (sess.user && sess.user.email) || '';
      if (res.status === 'linked') {
        setLinked(res.uid, email, name);
        try { await fbUser().getIdToken(true); } catch (e) {}
        api.notice = intent.mode === 'signin' ? 'Sudah masuk ke akun ini' : 'Google terhubung';
        if (viaPopup) { lsSet(NOTICE, api.notice); api.notice = ''; location.reload(); await new Promise(function () {}); }
        return;
      }
      // res.status: 'exists' (akun sudah ada) | 'created' (akun baru) -> pindah akun Firebase
      if (intent.mode === 'link' && intent.ask && res.status === 'exists' &&
          !confirm('Akun Google ini sudah punya profil RafChat. Masuk ke akun itu? Profil di perangkat ini akan diganti.')) {
        try { await sb.auth.signOut(); } catch (e) {}
        return;
      }
      await firebase.auth().signInWithCustomToken(res.token);
      setLinked(res.uid, email, name);
      location.reload();
      await new Promise(function () {});              // jangan lanjut; halaman dimuat ulang
    } catch (e) {
      console.error('Google login (Supabase)', e);
      dbg('GAGAL: ' + (e && (e.code + ' ' + e.message)));
      api.notice = (e && e.message) ? 'Gagal login Google: ' + String(e.message).slice(0, 120) : 'Gagal login Google';
    }
  }

  api.ready = (async function () {
    var saved = lsGet(NOTICE); if (saved) { lsDel(NOTICE); api.notice = saved; }   // pesan dari login popup sebelum reload
    var intent = readIntent();
    var hadError = urlError();
    try {
      if (!intent && !hadError) { cleanUrl(); return; }
      if (intent && intent.rid) { cleanUrl(); wait(intent); return; }   // melanjutkan menunggu hasil login (mis. setelah aplikasi dimuat ulang)
      lsDel(INTENT);
      if (!sb) { cleanUrl(); if (intent) api.notice = 'Login Google (Supabase) belum dikonfigurasi'; return; }
      if (!intent) { await sb.auth.getSession(); cleanUrl(); return; }
      await finish(intent, hadError, false);
    } catch (e) {
      console.error('Google login (Supabase)', e);
    }
  })();

  window.SBAUTH = api;
})(); 