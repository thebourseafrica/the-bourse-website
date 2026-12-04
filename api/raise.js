// POST /api/raise — forwards a Raise introduction request to your inbox or CRM via a webhook
// (Zapier, Make, Slack incoming webhook, HubSpot form endpoint, etc.). Set RAISE_WEBHOOK_URL.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const clip = (v, n) => String(v || '').trim().slice(0, n);
    const entry = {
      side: b.side === 'investor' ? 'Investor' : 'Raising capital',
      name: clip(b.name, 120), email: clip(b.email, 254).toLowerCase(),
      organisation: clip(b.org, 160), focus: clip(b.focus, 160), message: clip(b.msg, 4000),
      received: new Date().toISOString(),
    };
    if (!entry.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(entry.email)) return res.status(400).json({ error: 'Name and a valid email are required.' });
    const hook = process.env.RAISE_WEBHOOK_URL;
    if (!hook) return res.status(503).json({ error: 'Raise requests are not configured yet.' });
    const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `New Raise request from ${entry.name} (${entry.side})`, ...entry }) });
    if (!r.ok) throw new Error('Webhook failed');
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ error: 'That didn’t go through. Please try again.' });
  }
};
