// Pāṭhaka Folio Reader proxy: OpenAI-compatible endpoint -> Gemini. The key lives ONLY in env vars.
const http = require('http');
const KEY = process.env.GEMINI_API_KEY, TOKEN = process.env.PROXY_TOKEN || '';
const ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:8080', PORT = process.env.PORT || 8787;
if (!KEY) { console.error('Set GEMINI_API_KEY first (see .env.example).'); process.exit(1); }
const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS', 'Vary': 'Origin' };
const send = (res, code, obj) => { res.writeHead(code, { ...cors, 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (req.url === '/health') return send(res, 200, { ok: true });
  if (req.method !== 'POST' || !/\/chat\/completions$/.test(req.url)) return send(res, 404, { error: { message: 'Not found' } });
  if (TOKEN && req.headers.authorization !== 'Bearer ' + TOKEN) return send(res, 401, { error: { message: 'Bad access token' } });
  let raw = ''; for await (const c of req) { raw += c; if (raw.length > 14e6) return send(res, 413, { error: { message: 'Image too large' } }); }
  try {
    const b = JSON.parse(raw), sys = b.messages.find(m => m.role === 'system'), usr = b.messages.filter(m => m.role === 'user').pop();
    const parts = (Array.isArray(usr.content) ? usr.content : [{ type: 'text', text: usr.content }]).map(p => {
      if (p.type === 'image_url') { const m = /^data:([^;]+);base64,(.*)$/s.exec(p.image_url.url); if (!m) throw new Error('Bad image'); return { inlineData: { mimeType: m[1], data: m[2] } }; }
      return { text: p.text };
    });
    const body = { contents: [{ role: 'user', parts }], generationConfig: { temperature: 0.1, maxOutputTokens: 16384, responseMimeType: 'application/json' } };
    if (sys) body.systemInstruction = { parts: [{ text: typeof sys.content === 'string' ? sys.content : '' }] };
    const model = String(b.model || 'gemini-flash-latest').replace(/[^\w.\-]/g, '');
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY }, body: JSON.stringify(body), signal: AbortSignal.timeout(90000) });
    const j = await r.json();
    if (!r.ok) return send(res, r.status, { error: { message: (j.error && j.error.message) || 'Upstream error' } });
    const c = j.candidates && j.candidates[0];
    const text = ((c && c.content && c.content.parts) || []).filter(p => !p.thought).map(p => p.text || '').join('');
    send(res, 200, { choices: [{ message: { role: 'assistant', content: text }, finish_reason: c && c.finishReason === 'MAX_TOKENS' ? 'length' : 'stop' }] });
  } catch (e) { send(res, e.name === 'TimeoutError' ? 504 : 502, { error: { message: e.message } }); }
}).listen(PORT, () => console.log('Pathaka proxy on :' + PORT));
