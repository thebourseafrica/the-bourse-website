// POST /api/subscribe {email, source} — adds a reader to the Beehiiv publication.
const { beehiiv, config } = require('./_beehiiv');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const email = String(body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) return res.status(400).json({ error: 'Please enter a valid email address.' });
    const { pub } = config();
    await beehiiv(`/publications/${pub}/subscriptions`, {
      method: 'POST',
      body: {
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: 'website',
        utm_medium: 'organic',
        utm_campaign: String(body.source || 'home').slice(0, 60),
        referring_site: process.env.SITE_URL || undefined,
      },
    });
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(e.status && e.status < 500 ? 400 : 502).json({ error: 'We couldn’t add you just now. Please try again.' });
  }
};
