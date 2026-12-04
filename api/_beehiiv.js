// Shared helpers for talking to the Beehiiv API v2 (server-side only: the API key never reaches the browser).
const BASE = 'https://api.beehiiv.com/v2';

function config() {
  const key = process.env.BEEHIIV_API_KEY;
  const pub = process.env.BEEHIIV_PUBLICATION_ID;
  if (!key || !pub) throw Object.assign(new Error('Beehiiv is not configured: set BEEHIIV_API_KEY and BEEHIIV_PUBLICATION_ID.'), { status: 500 });
  return { key, pub };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// GET/POST with Beehiiv's "202 + Retry-After" handling for content that is still rendering.
async function beehiiv(path, { method = 'GET', body, tries = 3 } = {}) {
  const { key } = config();
  for (let attempt = 0; attempt < tries; attempt++) {
    const res = await fetch(BASE + path, {
      method,
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 202 && attempt < tries - 1) {
      await sleep(Math.min(5, Number(res.headers.get('retry-after')) || 2) * 1000);
      continue;
    }
    const text = await res.text();
    const json = text ? JSON.parse(text) : {};
    if (!res.ok) throw Object.assign(new Error(json?.errors?.[0]?.message || `Beehiiv error ${res.status}`), { status: res.status });
    return json;
  }
  throw Object.assign(new Error('Beehiiv is still preparing this content. Try again shortly.'), { status: 503 });
}

// Strip everything a web page should not inherit from an email/web render: scripts, styles, handlers, wrappers.
function cleanHtml(html = '') {
  let body = html;
  const m = body.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (m) body = m[1];
  return body
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .replace(/javascript:/gi, '')
    .trim();
}

const words = (html = '') => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

// The shape the website expects.
function toIssue(p, html) {
  return {
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle || '',
    authors: p.authors || [],
    date: p.displayed_date || p.publish_date || p.created,
    thumbnail: p.thumbnail_url || null,
    tags: p.content_tags || [],
    web_url: p.web_url,
    minutes: html ? Math.max(1, Math.round(words(html) / 230)) : undefined,
    ...(html !== undefined ? { html } : {}),
  };
}

module.exports = { beehiiv, config, cleanHtml, toIssue };
