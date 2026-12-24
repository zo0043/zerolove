export async function onRequestGet({ env }) {
  const endpoint = env.DAILY_HOT_API_URL || 'https://api-hot.imsyy.top/zhihu';
  try {
    const r = await fetch(endpoint);
    const json = await r.json();
    const items = (json.data || []).slice(0, 12).map(i => ({ title: i.title || '', tags: ['热点', '生活'] })).filter(x => x.title);
    return new Response(JSON.stringify({ items }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=1800' } });
  } catch (e) {
    return new Response(JSON.stringify({ items: [] }), { headers: { 'Content-Type': 'application/json' } });
  }
}
