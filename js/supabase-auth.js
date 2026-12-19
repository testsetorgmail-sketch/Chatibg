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
      lsDel(DONE);
      var q = { prompt: 'select_account' };
      if (opts.email) q.login_hint = opts.email;
      // Popup dibuka SINKRON dengan URL final (seperti popup Firebase) supaya APK/WebView menganggapnya klik pengguna.
      // Memakai alur implicit (tanpa PKCE) agar URL bisa dibuat tanpa menunggu; sesi tetap diverifikasi server lewat bridge.
      var popupUrl = cfg.url + '/auth/v1/authorize?' + new URLSearchParams(Object.assign({
        provider: 'google',
        redirect_to: new URL('sb-callback.html', location.href).href
      }, q)).toString();
      var w = null;
      try { w = window.open(popupUrl, 'sbgoogle', 'width=480,height=700'); } catch (e) { w = null; }
      if (!w) {   // popup diblokir -> cadangan: pindah halaman penuh
        var r;
        try {
          r = await sb.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: location.origin + location.pathname, queryParams: q }
          });
        } catch (e) { r = { error: e }; }
        if (r && r.error) { lsDel(INTENT); throw r.error; }
        await new Promise(function (res) { setTimeout(res, 5000); });
        return;
      }
      // Jangan menahan tombol: tunggu hasil popup di latar belakang supaya tombol tetap bisa ditekan lagi.
      (async function () {
        var res = await waitPopup(w, intent.t);
        if (res.cancel || res.error) { lsDel(INTENT); return; }   // dibatalkan / ditolak
        lsDel(INTENT);
        await finish(intent, false, true);
        var n = api.notice; api.notice = '';
        if (n && typeof toast === 'function') toast(n);
      })();
    },
    signOut: async function () {
      lsDel(LINKED); lsDel(INTENT);
      if (sb) { try { await sb.auth.signOut(); } catch (e) {} }
    }
  };

  function readDone() { try { return JSON.parse(lsGet(DONE) || 'null'); } catch (e) { return null; } }
  function waitPopup(w, t0) {
    return new Promise(function (resolve) {
      var done = false, closedAt = 0, iv;
      function fin(r) {
        if (done) return; done = true; clearInterval(iv);
        window.removeEventListener('message', onMsg); window.removeEventListener('storage', onSt);
        resolve(r || { cancel: true });
      }
      function onMsg(e) { if (e.origin === location.origin && e.data && e.data.rcsb === 'done') fin({ error: !!e.data.error }); }
      function onSt(e) { if (e.key === DONE && e.newValue) fin(readDone()); }
      window.addEventListener('message', onMsg); window.addEventListener('storage', onSt);
      iv = setInterval(function () {
        var d = readDone();
        if (d && d.t >= t0) return fin(d);
        var closed = false; try { closed = w.closed; } catch (e) {}
        if (closed) { if (!closedAt) closedAt = Date.now(); else if (Date.now() - closedAt > 1500) fin({ cancel: true }); }
        if (Date.now() - t0 > 5 * 60 * 1000) fin({ cancel: true });
      }, 400);
    });
  }

  /* Memproses sesi Supabase -> sesi Firebase. viaPopup: sukses selalu diakhiri reload halaman. */
  async function finish(intent, hadError, viaPopup) {
    try {
      var s = await sb.auth.getSession();            // menunggu pertukaran ?code= selesai
      var sess = s && s.data && s.data.session;
      if (!viaPopup) cleanUrl();
      if (hadError || !sess) { api.notice = hadError ? 'Login Google dibatalkan' : 'Login Google gagal, coba lagi'; return; }
      await window.claude.use('user');                // pastikan Firebase sudah siap
      var meta = (sess.user && sess.user.user_metadata) || {};
      var name = meta.full_name || meta.name || '';
      var res = await bridge(sess.access_token, intent.mode);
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
      api.notice = (e && e.message) ? 'Gagal login Google: ' + String(e.message).slice(0, 120) : 'Gagal login Google';
    }
  }

  api.ready = (async function () {
    var saved = lsGet(NOTICE); if (saved) { lsDel(NOTICE); api.notice = saved; }   // pesan dari login popup sebelum reload
    var intent = readIntent();
    var hadError = urlError();
    try {
      if (!intent && !hadError) { cleanUrl(); return; }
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