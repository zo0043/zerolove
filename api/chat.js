// Vercel Serverless Function: /api/chat (支持多模态图片与纯文本转发)
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  const passcode = process.env.ACCESS_PASSCODE;
  if (passcode && req.headers['x-access-passcode'] !== passcode) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const apiUrl = process.env.LLM_API_URL || 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'LLM_API_KEY not configured' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const upstream = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: body.model || process.env.LLM_MODEL || 'gemini-2.5-flash',
        temperature: body.temperature ?? 0.7,
        messages: body.messages || [],
      }),
    });
    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: 'Upstream failed', detail: String(err) });
  }
}
