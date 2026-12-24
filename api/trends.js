// Vercel Serverless Function: /api/trends (聚合 DailyHotApi 每日热点供话题雷达过滤)
export default async function handler(req, res) {
  const endpoint = process.env.DAILY_HOT_API_URL || 'https://api-hot.imsyy.top/zhihu';
  try {
    const r = await fetch(endpoint);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const json = await r.json();
    const list = (json.data || []).slice(0, 12).map(item => ({
      title: item.title || '',
      tags: ['热点', '生活', '话题']
    })).filter(x => x.title);
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate');
    return res.status(200).json({ items: list });
  } catch (err) {
    return res.status(200).json({ items: [] });
  }
}
