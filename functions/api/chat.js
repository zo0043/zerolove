export async function onRequestPost({ request, env }) {
  if (env.ACCESS_PASSCODE && request.headers.get('x-access-passcode') !== env.ACCESS_PASSCODE) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }
  const apiUrl = env.LLM_API_URL || 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
  const apiKey = env.LLM_API_KEY;
  if (!apiKey) return new Response(JSON.stringify({ error: 'LLM_API_KEY not configured' }), { status: 500 });
  const body = await request.json();
  const upstream = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: body.model || env.LLM_MODEL || 'gemini-2.5-flash',
      temperature: body.temperature ?? 0.7,
      messages: body.messages || [],
    }),
  });
  return new Response(await upstream.text(), { status: upstream.status, headers: { 'Content-Type': 'application/json' } });
}
