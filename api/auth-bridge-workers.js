/* Jembatan login Supabase (Google) -> Firebase, versi CLOUDFLARE WORKER (tanpa library, tanpa Vercel).
   Sama fungsinya dengan api/auth-bridge.js, tapi memakai REST API Google + WebCrypto.
   Environment variable (Worker > Settings > Variables and Secrets):
     SUPABASE_URL, SUPABASE_ANON_KEY, FIREBASE_SERVICE_ACCOUNT (isi JSON service account, tempel utuh; buat sebagai Secret) */

const enc = new TextEncoder(), dec = new TextDecoder();
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store'
};
function json(status, obj) { return new Response(JSON.stringify(obj), { status, headers: Object.assign({ 'Content-Type': 'application/json' }, CORS) }); }
function fail(status, code, error) { return json(status, { code, error }); }
function cfgErr(m) { const e = new Error(m); e.code = 'server-config'; return e; }

/* ---------- base64url ---------- */
function b64u(buf) {
  const b = new Uint8Array(buf); let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64uJson(o) { return b64u(enc.encode(JSON.stringify(o))); }
function b64uDecode(str) {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  const bin = atob(str), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}

/* ---------- service account ---------- */
let _sa = null, _key = null, _at = { t: '', exp: 0 }, _jwks = { k: null, exp: 0 };
function serviceAccount(env) {
  if (_sa) return _sa;
  if (!env.FIREBASE_SERVICE_ACCOUNT) throw cfgErr('FIREBASE_SERVICE_ACCOUNT kosong');
  let sa;
  try { sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT); } catch (e) { throw cfgErr('FIREBASE_SERVICE_ACCOUNT bukan JSON valid'); }
  if (!sa.private_key || !sa.client_email || !sa.project_id) throw cfgErr('Service account tidak lengkap');
  sa.private_key = String(sa.private_key).replace(/\\n/g, '\n');
  return (_sa = sa);
}
async function signKey(sa) {
  if (_key) return _key;
  const pem = sa.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  _key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  return _key;
}
async function signJwt(sa, claims) {
  const input = b64uJson({ alg: 'RS256', typ: 'JWT' }) + '.' + b64uJson(claims);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', await signKey(sa), enc.encode(input));
  return input + '.' + b64u(sig);
}
async function accessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  if (_at.t && _at.exp > now + 60) return _at.t;
  const jwt = await signJwt(sa, { iss: sa.client_email, scope: 'https://www.googleapis.com/auth/cloud-platform', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=' + encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer') + '&assertion=' + jwt
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw cfgErr('Gagal mendapat access token: ' + (j.error_description || j.error || r.status));
  _at = { t: j.access_token, exp: now + (j.expires_in || 3600) };
  return _at.t;
}
async function gapi(sa, url, method, body) {
  const r = await fetch(url, {
    method, headers: { Authorization: 'Bearer ' + await accessToken(sa), 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await r.text(); let j = {};
  try { j = JSON.parse(text); } catch (e) {}
  if (!r.ok) { const err = new Error((j.error && j.error.message) || ('HTTP ' + r.status)); err.status = r.status; throw err; }
  return j;
}

/* ---------- Firebase Auth (REST) ---------- */
const IT = (sa) => 'https://identitytoolkit.googleapis.com/v1/projects/' + sa.project_id;
async function lookup(sa, body) { const j = await gapi(sa, IT(sa) + '/accounts:lookup', 'POST', body); return (j.users && j.users[0]) || null; }
const claimsOf = (rec) => { try { return JSON.parse(rec.customAttributes || '{}'); } catch (e) { return {}; } };
function bridgeable(rec) {
  return claimsOf(rec).sbg === true || (rec.providerUserInfo || []).some((p) => p.providerId === 'google.com');
}
async function markBridged(sa, uid) {
  const rec = await lookup(sa, { localId: [uid] });
  await gapi(sa, IT(sa) + '/accounts:update', 'POST', { localId: uid, customAttributes: JSON.stringify(Object.assign({}, claimsOf(rec || {}), { sbg: true })) });
}
async function customToken(sa, uid) {
  const now = Math.floor(Date.now() / 1000);
  return signJwt(sa, { iss: sa.client_email, sub: sa.client_email, aud: 'https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit', iat: now, exp: now + 3000, uid });
}
async function verifyIdToken(sa, token) {
  const p = String(token).split('.');
  if (p.length !== 3) throw new Error('format');
  const head = JSON.parse(dec.decode(b64uDecode(p[0]))), pay = JSON.parse(dec.decode(b64uDecode(p[1])));
  if (head.alg !== 'RS256') throw new Error('alg');
  if (!_jwks.k || _jwks.exp < Date.now()) {
    const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com');
    const j = await r.json(); _jwks = { k: j.keys || [], exp: Date.now() + 3600e3 };
  }
  const jwk = _jwks.k.find((k) => k.kid === head.kid);
  if (!jwk) throw new Error('kid');
  const ck = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', ck, b64uDecode(p[2]), enc.encode(p[0] + '.' + p[1]));
  const now = Math.floor(Date.now() / 1000);
  if (!ok || pay.aud !== sa.project_id || pay.iss !== 'https://securetoken.google.com/' + sa.project_id || pay.exp < now || !pay.sub) throw new Error('claims');
  return { uid: pay.sub };
}

/* ---------- Supabase ---------- */
async function supabaseUser(env, token) {
  const base = String(env.SUPABASE_URL || '').trim().replace(/\/+$/, ''), key = String(env.SUPABASE_ANON_KEY || '').trim();
  if (!base || !key) throw cfgErr('SUPABASE_URL/SUPABASE_ANON_KEY kosong');
  const r = await fetch(base + '/auth/v1/user', { headers: { apikey: key, Authorization: 'Bearer ' + token } });
  return r.ok ? r.json() : null;
}
function googleEmail(u) {
  const gi = (u.identities || []).find((i) => i.provider === 'google');
  const d = gi && gi.identity_data;
  if (!d || !d.email || d.email_verified === false) return '';
  return String(d.email).trim().toLowerCase();
}

/* ---------- Relay (Firestore REST, koleksi sbRelay) ---------- */
const FS = (sa, rid) => 'https://firestore.googleapis.com/v1/projects/' + sa.project_id + '/databases/(default)/documents/sbRelay/' + rid;
async function relay(sa, env, body) {
  const rid = String(body.rid || '');
  if (!/^[A-Za-z0-9_-]{32,64}$/.test(rid)) return fail(400, 'bad-rid', 'ID tidak valid');
  if (body.action === 'relay-put') {
    const exp = String(Date.now() + 10 * 60 * 1000);
    if (body.error) {
      await gapi(sa, FS(sa, rid), 'PATCH', { fields: { error: { booleanValue: true }, exp: { integerValue: exp } } });
      return json(200, { ok: true });
    }
    const u = await supabaseUser(env, body.sbToken);
    if (!u) return fail(401, 'bad-token', 'Token Supabase tidak valid');
    const em = googleEmail(u);
    if (!em) return fail(400, 'not-google', 'Bukan login Google yang terverifikasi');
    const md = u.user_metadata || {};
    await gapi(sa, FS(sa, rid), 'PATCH', { fields: {
      token: { stringValue: String(body.sbToken) }, email: { stringValue: em },
      name: { stringValue: String(md.full_name || md.name || '') }, exp: { integerValue: exp }
    } });
    return json(200, { ok: true });
  }
  let doc;
  try { doc = await gapi(sa, FS(sa, rid), 'GET'); }
  catch (e) { if (e.status === 404) return json(200, { pending: true }); throw e; }
  try { await gapi(sa, FS(sa, rid), 'DELETE'); } catch (e) {}
  const f = doc.fields || {}, sv = (k) => (f[k] && f[k].stringValue) || '';
  if (!f.exp || Number(f.exp.integerValue) < Date.now()) return json(200, { pending: true });
  if (f.error) return json(200, { error: true });
  return json(200, { sbToken: sv('token'), email: sv('email'), name: sv('name') });
}

/* ---------- Handler ---------- */
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (req.method !== 'POST') return fail(405, 'method', 'Method not allowed');
    try {
      const sa = serviceAccount(env);
      const body = await req.json().catch(() => ({}));
      if (body.action === 'relay-put' || body.action === 'relay-get') return await relay(sa, env, body);

      const { fbToken, sbToken } = body;
      const mode = body.mode === 'signin' ? 'signin' : 'link';
      if (!fbToken || !sbToken) return fail(400, 'bad-token', 'Token tidak lengkap');

      let U;
      try { U = (await verifyIdToken(sa, fbToken)).uid; }
      catch (e) { return fail(401, 'bad-token', 'Token Firebase tidak valid'); }

      const su = await supabaseUser(env, sbToken);
      if (!su) return fail(401, 'bad-token', 'Token Supabase tidak valid');
      const email = googleEmail(su);
      if (!email) return fail(400, 'not-google', 'Bukan login Google yang terverifikasi');

      const existing = await lookup(sa, { email: [email] });

      if (existing && existing.localId !== U) {
        if (!bridgeable(existing)) return fail(409, 'email_conflict', 'Email sudah dipakai akun lain');
        await markBridged(sa, existing.localId);
        return json(200, { status: 'exists', uid: existing.localId, email, token: await customToken(sa, existing.localId) });
      }
      if (existing && existing.localId === U) {
        await markBridged(sa, U);
        return json(200, { status: 'linked', uid: U, email });
      }
      if (mode === 'link') {
        const cur = await lookup(sa, { localId: [U] });
        if (cur && cur.email && cur.email.toLowerCase() !== email) return fail(409, 'already-linked', 'Akun sudah terhubung dengan email lain');
        try {
          await gapi(sa, IT(sa) + '/accounts:update', 'POST', { localId: U, email, emailVerified: true });
        } catch (e) {
          if (/EMAIL_EXISTS/.test(e.message)) return fail(409, 'email_conflict', 'Email sudah dipakai akun lain');
          throw e;
        }
        await markBridged(sa, U);
        return json(200, { status: 'linked', uid: U, email });
      }
      const nu = await gapi(sa, IT(sa) + '/accounts', 'POST', { email, emailVerified: true, customAttributes: JSON.stringify({ sbg: true }) });
      return json(200, { status: 'created', uid: nu.localId, email, token: await customToken(sa, nu.localId) });
    } catch (e) {
      console.error('auth-bridge', e && e.message);
      if (e && e.code === 'server-config') return fail(500, 'server-config', 'Server belum dikonfigurasi: ' + e.message);
      return fail(500, 'bridge-failed', 'Gagal memproses login: ' + String(e && e.message || e).slice(0, 150));
    }
  }
}; 