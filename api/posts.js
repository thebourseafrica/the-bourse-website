// GET /api/posts — every published web post, newest first, mapped for the website.
const { beehiiv, config, cleanHtml, toIssue } = require('./_beehiiv');

module.exports = async (req, res) => {
  try {
    const { pub } = config();
    const posts = [];
    let withContent = true; // content is only used for reading time; drop it if Beehiiv is still rendering
    for (let page = 1; page <= 10; page++) {
      const q = new URLSearchParams({ status: 'confirmed', order_by: 'publish_date', direction: 'desc', limit: '100', page: String(page), hidden_from_feed: 'false' });
      if (withContent) q.append('expand[]', 'free_web_content');
      let j;
      try { j = await beehiiv(`/publications/${pub}/posts?${q}`); }
      catch (e) { if (e.status === 503 && withContent) { withContent = false; page--; continue; } throw e; }
      for (const p of j.data || []) {
        if (p.platform === 'email') continue; // email-only sends have no web page
        const html = cleanHtml(p?.content?.free?.web || '');
        const issue = toIssue(p, html);
        delete issue.html; // keep the list light; /api/post returns the body
        posts.push(issue);
      }
      if (!j.total_pages || page >= j.total_pages) break;
    }
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
    res.status(200).json({ posts });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
  }
};
