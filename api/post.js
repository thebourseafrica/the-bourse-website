// GET /api/post?slug=... — one published post with its cleaned web HTML.
const { beehiiv, config, cleanHtml, toIssue } = require('./_beehiiv');

module.exports = async (req, res) => {
  try {
    const slug = String(req.query.slug || '').trim();
    if (!/^[a-z0-9-]{1,200}$/i.test(slug)) return res.status(400).json({ error: 'A valid slug is required.' });
    const { pub } = config();
    const q = new URLSearchParams({ status: 'confirmed', limit: '1' });
    q.append('slugs[]', slug);
    q.append('expand[]', 'free_web_content');
    const j = await beehiiv(`/publications/${pub}/posts?${q}`);
    const p = (j.data || [])[0];
    if (!p) return res.status(404).json({ error: 'Issue not found.' });
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=86400');
    res.status(200).json(toIssue(p, cleanHtml(p?.content?.free?.web || '')));
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
  }
};
