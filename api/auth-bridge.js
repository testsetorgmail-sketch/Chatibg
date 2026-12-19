/* Jembatan login: Supabase (Google) -> Firebase.
   Data aplikasi ada di Firestore dan aturannya memakai request.auth.uid, jadi setelah login Google di Supabase
   kita tetap perlu sesi Firebase. Fungsi ini memverifikasi KEDUA token, lalu:
     - mode "link"  : mengikat akun Firebase perangkat ini ke email Google (uid & profil tetap),
                      atau, bila email itu sudah punya akun, mengembalikan custom token akun tersebut.
     - mode "signin": masuk ke akun yang terikat email itu, atau membuat akun baru bila belum ada.
   Environment variable (Vercel > Settings > Environment Variables):
     SUPABASE_URL, SUPABASE_ANON_KEY, FIREBASE_SERVICE_ACCOUNT (isi JSON service account, satu baris). */
const admin = require('firebase-admin');

function initAdmin() {
  if (admin.apps.length) return;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) throw Object.assign(new Error('FIREBASE_SERVICE_ACCOUNT kosong'), { code: 'server-config' });
  const sa = JSON.parse(raw);
  if (sa.private_key) sa.private_key = String(sa.private_key).replace(/\\n/g, '\n');
  admin.initializeApp({ credential: admin.credential.cert(sa) });
}

function fail(res, status, code, error) {
  return res.status(status).json({ code, error });
}

async function supabaseUser(token) {
  const base = String(process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = process.env.SUPABASE_ANON_KEY;
  if (!base || !key) throw Object.assign(new Error('SUPABASE_URL/SUPABASE_ANON_KEY kosong'), { code: 'server-config' });
  const r = await fetch(base + '/auth/v1/user', { headers: { apikey: key, Authorization: 'Bearer ' + token } });
  if (!r.ok) return null;
  return r.json();
}

/* Email Google yang sudah diverifikasi Google (bukan sekadar email akun Supabase). */
function googleEmail(u) {
  const gi = (u.identities || []).find((i) => i.provider === 'google');
  const d = gi && gi.identity_data;
  if (!d || !d.email || d.email_verified === false) return '';
  return String(d.email).trim().toLowerCase();
}

/* Akun Firebase yang boleh dibuka lewat email: hasil bridge ini (claim sbg) atau akun lama yang tertaut Google. */
function bridgeable(rec) {
  return (rec.customClaims && rec.customClaims.sbg === true) ||
    (rec.providerData || []).some((p) => p.providerId === 'google.com');
}

async function markBridged(uid) {
  const rec = await admin.auth().getUser(uid);
  await admin.auth().setCustomUserClaims(uid, Object.assign({}, rec.customClaims || {}, { sbg: true }));
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  // CORS: dibutuhkan bila aplikasi di domain lain (mis. Cloudflare) memanggil bridge di Vercel. Aman: akses tetap butuh token.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return fail(res, 405, 'method', 'Method not allowed');
  try {
    initAdmin();
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    // Relay: login Google sering selesai di browser lain (Chrome) yang penyimpanannya terpisah dari APK.
    // Halaman sb-callback menitipkan token di sini (kunci rahasia acak "rid"), lalu aplikasi mengambilnya.
    if (body.action === 'relay-put' || body.action === 'relay-get') {
      const rid = String(body.rid || '');
      if (!/^[A-Za-z0-9_-]{32,64}$/.test(rid)) return fail(res, 400, 'bad-rid', 'ID tidak valid');
      const ref = admin.firestore().doc('sbRelay/' + rid);
      if (body.action === 'relay-put') {
        if (body.error) { await ref.set({ error: true, exp: Date.now() + 10 * 60 * 1000 }); return res.status(200).json({ ok: true }); }
        const u = await supabaseUser(body.sbToken);
        if (!u) return fail(res, 401, 'bad-token', 'Token Supabase tidak valid');
        const em = googleEmail(u);
        if (!em) return fail(res, 400, 'not-google', 'Bukan login Google yang terverifikasi');
        const md = u.user_metadata || {};
        await ref.set({ token: body.sbToken, email: em, name: String(md.full_name || md.name || ''), exp: Date.now() + 10 * 60 * 1000 });
        return res.status(200).json({ ok: true });
      }
      const snap = await ref.get();
      if (!snap.exists) return res.status(200).json({ pending: true });
      const d = snap.data();
      await ref.delete();
      if (!d.exp || d.exp < Date.now()) return res.status(200).json({ pending: true });
      if (d.error) return res.status(200).json({ error: true });
      return res.status(200).json({ sbToken: d.token, email: d.email, name: d.name });
    }
    const { fbToken, sbToken } = body;
    const mode = body.mode === 'signin' ? 'signin' : 'link';
    if (!fbToken || !sbToken) return fail(res, 400, 'bad-token', 'Token tidak lengkap');

    let decoded;
    try { decoded = await admin.auth().verifyIdToken(fbToken); }
    catch (e) { return fail(res, 401, 'bad-token', 'Token Firebase tidak valid'); }
    const U = decoded.uid;

    const su = await supabaseUser(sbToken);
    if (!su) return fail(res, 401, 'bad-token', 'Token Supabase tidak valid');
    const email = googleEmail(su);
    if (!email) return fail(res, 400, 'not-google', 'Bukan login Google yang terverifikasi');

    let existing = null;
    try { existing = await admin.auth().getUserByEmail(email); }
    catch (e) { if (e.code !== 'auth/user-not-found') throw e; }

    // Email ini sudah terikat ke akun lain -> beri token akun itu (klien yang memutuskan pindah atau tidak)
    if (existing && existing.uid !== U) {
      if (!bridgeable(existing)) return fail(res, 409, 'email_conflict', 'Email sudah dipakai akun lain');
      await markBridged(existing.uid);
      const token = await admin.auth().createCustomToken(existing.uid);
      return res.status(200).json({ status: 'exists', uid: existing.uid, email, token });
    }

    // Email ini sudah terikat ke akun yang sedang dipakai
    if (existing && existing.uid === U) {
      await markBridged(U);
      return res.status(200).json({ status: 'linked', uid: U, email });
    }

    // Email belum terikat ke akun mana pun
    if (mode === 'link') {
      const cur = await admin.auth().getUser(U);
      if (cur.email && cur.email.toLowerCase() !== email) return fail(res, 409, 'already-linked', 'Akun sudah terhubung dengan email lain');
      try { await admin.auth().updateUser(U, { email, emailVerified: true }); }
      catch (e) {
        if (e.code === 'auth/email-already-exists') return fail(res, 409, 'email_conflict', 'Email sudah dipakai akun lain');
        throw e;
      }
      await markBridged(U);
      return res.status(200).json({ status: 'linked', uid: U, email });
    }

    // mode "signin": buat akun baru untuk email ini
    const nu = await admin.auth().createUser({ email, emailVerified: true });
    await admin.auth().setCustomUserClaims(nu.uid, { sbg: true });
    const token = await admin.auth().createCustomToken(nu.uid);
    return res.status(200).json({ status: 'created', uid: nu.uid, email, token });
  } catch (e) {
    console.error('auth-bridge', e);
    if (e && e.code === 'server-config') return fail(res, 500, 'server-config', 'Server belum dikonfigurasi');
    return fail(res, 500, 'bridge-failed', 'Gagal memproses login');
  }
}; 