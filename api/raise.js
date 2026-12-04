// POST /api/raise — Bourse Ventures and event-services enquiries.
// Forwards each enquiry as JSON to RAISE_WEBHOOK_URL (Zapier, Make, Slack incoming webhook, Google Apps Script, a CRM form endpoint…).
// Without RAISE_WEBHOOK_URL it answers 503 and the website falls back to opening the visitor's email app.
const KIND = { raise: 'Raising capital', invest: 'Investor', events: 'Event services' };
const FIELDS = {
  name: 120, email: 254, company: 160, website: 300, firm: 160, investor_type: 60, industry: 80, country: 80, stage: 60,
  amount: 40, instrument: 40, revenue: 40, pitch: 600, deck: 500, ticket: 40, focus: 200, deals: 200, date: 80, services: 200, note: 1500,
};
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const type = KIND[b.type] ? b.type : 'raise';
    const entry = { kind: KIND[type] };
    for (const [k, n] of Object.entries(FIELDS)) {
      const v = Array.isArray(b[k]) ? b[k].join(', ') : b[k];
      if (v != null && String(v).trim()) entry[k] = String(v).trim().slice(0, n);
    }
    if (entry.email) entry.email = entry.email.toLowerCase();
    if (!entry.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(entry.email || '')) return res.status(400).json({ error: 'Name and a valid email are required.' });
    entry.received = new Date().toISOString();
    const hook = process.env.RAISE_WEBHOOK_URL;
    if (!hook) return res.status(503).json({ error: 'Enquiries are not configured yet.' });
    const title = type === 'events' ? 'New event enquiry' : `New Bourse Ventures enquiry (${entry.kind})`;
    const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `${title} from ${entry.name} <${entry.email}>`, ...entry }) });
    if (!r.ok) throw new Error('Webhook failed');
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ error: 'That didn’t go through. Please try again.' });
  }
};
