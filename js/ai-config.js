/* Konfigurasi Rafz AI. Isi apiKey lalu simpan.
   PERINGATAN: file ini dikirim ke browser, jadi API key bisa dilihat siapa saja yang membuka web.
   Untuk produksi, sebaiknya arahkan "endpoint" ke proxy milikmu (misalnya Cloudflare Worker) yang menyimpan key secara rahasia. */
window.RAFZ_AI={
  name:'Rafz AI',
  provider:'openai',   // 'openai' (kompatibel OpenAI) atau 'anthropic'
  endpoint:'https://bansos.gratis/v1',
  model:'gpt-6.2-astra',
  apiKey:'sk-jZutXTuOty8l6pv44kyRKhXT3bu1MQL1vfCdvTACcwpnnBwA',
  maxTokens:1024,
  system:'Kamu adalah Rafz AI, asisten pintar di dalam aplikasi chat RafChat. Jawab ramah, singkat, dan jelas. Gunakan bahasa yang sama dengan pengguna.'
  /* Contoh penyedia lain (provider tetap 'openai'):
     Gemini : endpoint 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', model 'gemini-2.0-flash'
     Groq   : endpoint 'https://api.groq.com/openai/v1/chat/completions', model 'llama-3.3-70b-versatile'
     OpenRouter: endpoint 'https://openrouter.ai/api/v1/chat/completions', model 'openai/gpt-4o-mini'
     DeepSeek: endpoint 'https://api.deepseek.com/chat/completions', model 'deepseek-chat'
     Claude : provider 'anthropic', endpoint 'https://api.anthropic.com/v1/messages', model 'claude-haiku-4-5' */
};
