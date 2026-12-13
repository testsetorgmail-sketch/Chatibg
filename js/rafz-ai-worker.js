// Cloudflare Worker: proxy Rafz AI (menyimpan kunci API secara rahasia + mengatasi CORS)
// Secret yang perlu dibuat di Cloudflare: API_KEY
// Variabel opsional: ENDPOINT (default: Gemini)
export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Rafz AI proxy aktif', { headers: cors });
    if (!env.API_KEY) {
      return new Response(JSON.stringify({ error: { message: 'API_KEY belum dibuat di Worker' } }), {
        status: 500, headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }
    const url = env.ENDPOINT || 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + env.API_KEY },
        body: await req.text()
      });
      return new Response(r.body, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
    } catch (e) {
      return new Response(JSON.stringify({ error: { message: 'Worker gagal menghubungi AI: ' + e.message } }), {
        status: 502, headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }
  }
};
