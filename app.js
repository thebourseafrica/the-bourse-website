{
const BH = 'https://bourse-newsletter.beehiiv.com/';
const API = (document.querySelector('meta[name=bourse-api]') || {}).content || '';
const SECTIONS = [
  { id: 'finance', name: 'Finance', line: 'Capital, credit and the institutions that move money.', subs: [] },
  { id: 'economics', name: 'Economics', line: 'How economies grow, stall and are governed.', subs: [{ id: 'political-economics', name: 'Political Economics' }, { id: 'geoeconomics', name: 'GeoEconomics' }] },
  { id: 'business-investments', name: 'Business & Investments', line: 'The companies, the deals and the money behind them.', subs: [{ id: 'deals', name: 'Deals' }, { id: 'companies', name: 'Companies' }] },
  { id: 'industries', name: 'Industries', line: 'The sectors reshaping emerging economies, from retail to technology.', subs: [] },
  { id: 'case-studies', name: 'Case Studies', line: 'The definitive stories of companies and institutions that shaped their markets.', subs: [] },
  { id: 'leaders', name: 'Leaders', line: 'The people who run institutions, and how they decide.', subs: [] }
];
let ISSUES = [
  { title: 'The Coca-Cola Machine: How the World’s Biggest Beverage Brand Stays Undefeated', short: 'The Coca-Cola Machine', slug: 'the-coca-cola-machine-how-the-world-s-biggest-beverage-brand-stays-undefeated', sub: 'Tell me of a place on this planet where I cannot find Coke', dek: 'How bottlers, brands and distribution keep the world’s biggest beverage company undefeated.', kicker: 'Case Study', tags: ['case-studies', 'business-investments', 'companies'], date: 'Mar 6, 2025', min: '8 min', by: 'The Bourse Africa, Easter Fanning & Joseph Karobio', img: 'img/coke.jpg', alt: 'A bottle of Coca-Cola', href: BH + 'p/the-coca-cola-machine-how-the-world-s-biggest-beverage-brand-stays-undefeated', ext: true },
  { title: 'How AI Is Transforming Africa', short: 'How AI Is Transforming Africa', slug: 'how-ai-is-transforming-africa', sub: 'AI in Africa means more than just ChatGPT', dek: 'From health and agriculture to payments and education: solutions built for local problems.', kicker: 'Industries', tags: ['industries'], date: 'Jan 26, 2025', min: '9 min', by: 'The Bourse Africa & Easter Fanning', img: 'img/servers.jpg', alt: 'Server racks', href: BH + 'p/how-ai-is-transforming-africa', ext: true },
  { title: 'From Empty Aisles to Packed Shelves: Kenya’s Retail Revolution', short: 'From Empty Aisles to Packed Shelves', slug: 'from-empty-aisles-to-packed-shelves-kenya-s-retail-revolution', sub: 'The Retail Phoenix is Rising', dek: 'After Nakumatt and Tuskys fell, Naivas and Carrefour rose — and Quickmart, China Square and Panda Mart followed.', kicker: 'Industries', tags: ['industries'], date: 'Jan 11, 2025', min: '11 min', by: 'The Bourse Africa & Easter Fanning', img: 'img/retail-aisle.jpg', alt: 'A supermarket aisle', href: BH + 'p/from-empty-aisles-to-packed-shelves-kenya-s-retail-revolution', ext: true },
  { title: 'The Middle Class is Growing, But Is it Really?', short: 'The Middle Class is Growing, But Is it Really?', slug: 'the-middle-class-is-growing-but-is-it-really', sub: 'Does the growth we are seeing mean anything?', dek: 'Kenya’s middle class drives consumption and start-ups — but inflation and inequality dilute its gains.', kicker: 'Economics', tags: ['economics'], date: 'Jan 3, 2025', min: '8 min', by: 'Easter Fanning', img: 'img/market.jpg', alt: 'A produce market seen from above', href: BH + 'p/the-middle-class-is-growing-but-is-it-really', ext: true },
  { title: 'Through the Turbulence', short: 'Through the Turbulence', slug: 'through-the-turbulence', sub: 'A Narrative of Hope for Kenya Airways', dek: 'From East African Airways in 1946 to privatisation, a debt-funded expansion, a planned delisting — and the first operating profit in a decade.', kicker: 'Case Study', tags: ['case-studies', 'finance'], date: 'Apr 12, 2024', min: '9 min', by: 'Easter Fanning', img: 'img/kq-wing.jpg', alt: 'A Kenya Airways wingtip above the clouds', href: '#through-the-turbulence', ext: false }
];
const BUNDLED = ISSUES.slice();
const BOOKS = [
  ['The Real Thing: Truth and Power at the Coca-Cola Company', 'Constance L. Hays', '2004', 'The inside history of the bottler system and the brand our Coca-Cola case study describes from the outside.', 0],
  ['Hard Landing', 'Thomas Petzinger Jr.', '1995', 'Why airlines are among the hardest businesses to run profitably — context for any national carrier’s turnaround.', 4],
  ['Poor Economics', 'Abhijit V. Banerjee & Esther Duflo', '2011', 'How households near the line between poverty and the middle class actually earn, save and spend.', 3],
  ['The Fortune at the Bottom of the Pyramid', 'C. K. Prahalad', '2004', 'The case for serving price-sensitive consumers profitably — the logic behind modern retail’s expansion.', 2],
  ['It’s Our Turn to Eat', 'Michela Wrong', '2009', 'Kenya’s political economy through one whistleblower’s story — how power and procurement shape markets.', 4],
  ['Power and Prediction', 'Ajay Agrawal, Joshua Gans & Avi Goldfarb', '2022', 'Why AI changes who decides, not just how fast — a frame for judging which AI ventures will last.', 1]
];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const allIds = [];
SECTIONS.forEach((s) => { allIds.push(s.id); s.subs.forEach((x) => allIds.push(x.id)); });
const nameOf = (id) => { for (const s of SECTIONS) { if (s.id === id) return s.name; for (const x of s.subs) if (x.id === id) return x.name; } return ''; };
const parentOf = (id) => SECTIONS.find((s) => s.id === id || s.subs.some((x) => x.id === id));
const countFor = (id) => ISSUES.filter((i) => i.tags.includes(id)).length;
const plural = (n) => n === 0 ? 'First issues in preparation' : n + (n === 1 ? ' issue' : ' issues');
const lnk = (i) => `href="${esc(i.href)}"`;
const $ = (id) => document.getElementById(id);

// panel + footer sections
const drawPanel = () => { $('panelSections').innerHTML = SECTIONS.map((s) => `<div class="pgroup"><a class="pparent" href="#${s.id}">${esc(s.name)}</a>${s.subs.length ? `<div class="psubs">${s.subs.map((x) => `<a href="#${x.id}">${esc(x.name)}</a>`).join('')}</div>` : ''}</div>`).join(''); };
$('footSections').innerHTML += SECTIONS.map((s) => `<a href="#${s.id}">${esc(s.name)}</a>${s.subs.map((x) => `<a href="#${x.id}" style="padding-left:14px">${esc(x.name)}</a>`).join('')}`).join('');

// tile wall
const photo = (img, alt, kick, title, href) => `<a class="tile ph" href="${href}"><img src="${img}" alt="${esc(alt)}" loading="lazy"><span class="t"><span class="cap" style="font-size:10px;opacity:.85">${esc(kick)}</span><span class="h">${esc(title)}</span></span></a>`;
const type = (bg, fg, kick, title, href) => `<a class="tile" href="${href}" style="background:${bg};color:${fg}"><span class="t"><span class="cap" style="font-size:10px;opacity:.85">${esc(kick)}</span><span class="h">${esc(title)}</span></span></a>`;
const iph = (i) => photo(i.img, i.alt, i.kicker, i.short, i.href);
const fill = (k) => ISSUES[k] ? iph(ISSUES[k]) : '';

const card = (i, badge) => `<article class="card"><a class="img" ${lnk(i)}><img src="${i.img}" alt="${esc(i.alt)}" style="aspect-ratio:1" loading="lazy"><span class="badge cap">${esc(badge)}</span></a><div style="display:flex;justify-content:space-between;gap:12px"><span class="cap k" style="font-size:11px">${esc(i.kicker)}</span><span class="m" style="font-size:12px">${esc(i.date)}</span></div><a ${lnk(i)}><h3 class="h" style="font-size:27px;line-height:1.1">${esc(i.short)}</h3></a><p style="margin:0;color:var(--soft);font-size:17px">${esc(i.dek)}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="pill dark cap" ${lnk(i)}>Read${i.ext ? ' ↗' : ''}</a></div></article>`;
const item = (i) => `<a class="item" ${lnk(i)}><img src="${i.img}" alt="" loading="lazy"><span style="display:flex;flex-direction:column;gap:5px"><span class="cap k" style="font-size:11px">${esc(i.kicker)}</span><span class="h" style="font-size:23px;line-height:1.15">${esc(i.title)}</span><span style="font-size:16px;font-style:italic;color:var(--mute)">${esc(i.sub)}</span><span class="m" style="font-size:12px">${esc(i.by)}</span></span><span class="m meta" style="text-align:right">${esc(i.date)}<br>${esc(i.min)}${i.ext ? ' · Beehiiv ↗' : ''}</span></a>`;
function renderData() {
drawPanel();
$('rowA').innerHTML = [fill(0), type('#7A2420', '#FBF8F1', '', 'Economics', '#economics'), fill(4), type('#F2EDE3', '#17140F', '', 'Business & Investments', '#business-investments'), fill(2), type('#7A2420', '#FBF8F1', '', 'Industries', '#industries'), type('#F2EDE3', '#17140F', '', 'Leaders', '#leaders'), photo('img/johannesburg.jpg', 'Johannesburg at sunset', 'Explore', 'Finance', '#finance')].join('');
$('rowB').innerHTML = [type('#17140F', '#FBF8F1', 'Coming soon', 'Episodes', '#episodes'), fill(3), type('#E3DCCF', '#17140F', '', 'Case Studies', '#case-studies'), fill(1), type('#7A2420', '#FBF8F1', 'Library', 'Reading List', '#reading-list'), photo('img/lagos.jpg', 'Lagos Island', 'Economics', 'GeoEconomics', '#geoeconomics'), type('#17140F', '#FBF8F1', 'Transaction Advisory', 'Raise', '#raise')].join('');
$('recent').innerHTML = ISSUES.slice(0, 3).map((i, n) => card(i, n ? i.date.split(' ')[0] + ' ' + i.date.split(' ').pop() : 'Latest')).join('');
$('allList').innerHTML = ISSUES.map(item).join('');
const cs = ISSUES.filter((i) => i.tags.includes('case-studies')).slice(0, 3);
$('cases').innerHTML = cs.map((i) => `<a ${lnk(i)} style="display:flex;flex-direction:column;gap:12px"><img src="${i.img}" alt="${esc(i.alt)}" style="aspect-ratio:4/3" loading="lazy"><span class="cap" style="color:#BDB5AA;font-size:11px">${esc(i.date)} · ${esc(i.min)}</span><span class="h" style="font-size:28px;line-height:1.1">${esc(i.short)}</span><span style="font-style:italic;color:#D9D1C2">${esc(i.sub)}</span></a>`).join('') +
  (cs.length < 3 ? `<div style="display:flex;flex-direction:column;gap:12px"><div style="aspect-ratio:4/3;border-radius:12px;border:1px dashed #5E5852;display:flex;align-items:center;justify-content:center"><span class="cap" style="color:#8A837B">In preparation</span></div><span class="cap" style="color:#BDB5AA;font-size:11px">Announced March 2025</span><span class="h" style="font-size:28px;line-height:1.1">Rwanda — Phoenix</span><span style="font-style:italic;color:#D9D1C2">Announced in The Coca-Cola Machine issue.</span></div>` : '');
$('explore').innerHTML = SECTIONS.map((s) => `<div class="secrow"><a class="pill dark" href="#${s.id}">${esc(s.name)}</a>${s.subs.map((x) => `<a class="pill" href="#${x.id}">${esc(x.name)}</a>`).join('')}<span class="m" style="margin-left:auto">${plural(countFor(s.id))}</span></div>`).join('');
$('books').innerHTML = BOOKS.map(([t, a, y, why, n]) => { const i = ISSUES.find((x) => x.slug === BUNDLED[n].slug) || BUNDLED[n]; return `<article style="display:grid;grid-template-columns:120px minmax(0,1fr);gap:28px;border-top:1px solid var(--rule);padding:28px 0"><div style="aspect-ratio:2/3;border-radius:8px;background:var(--ink);color:var(--bg);padding:12px;display:flex;flex-direction:column;justify-content:space-between"><span class="h" style="font-size:15px;line-height:1.1">${esc(t.split(':')[0])}</span><span class="ui" style="font-size:9px;color:#BDB5AA">${esc(a)}</span></div><div style="display:flex;flex-direction:column;gap:8px"><h2 class="h" style="font-size:28px;line-height:1.1">${esc(t)}</h2><span class="m" style="color:var(--ink)">${esc(a)} · ${esc(y)}</span><p style="margin:0;color:var(--soft)">${esc(why)}</p><a class="m" ${lnk(i)}>Read alongside: <span style="color:var(--ink);font-weight:500">${esc(i.short)}</span> →</a></div></article>`; }).join('');
}
renderData();

$('shares').innerHTML = [['Government of Kenya', 48.9], ['KQ Lenders 2017 (bank consortium)', 38.1], ['KLM (Royal Dutch Airlines)', 7.8], ['Minority shareholders (via the NSE)', 2.8], ['Employee Share Ownership Plan', 2.4]].map(([l, v], n) => `<div class="bar-row"><div>${esc(l)}<div class="track"><i style="width:${v}%;${n ? '' : 'background:var(--ox)'}"></i></div></div><div style="text-align:right;font-weight:600">${v}%</div></div>`).join('');
$('toc').innerHTML = ['A bit of history', 'The birth of Kenya Airways', 'KQ takes off', 'The start of turbulence', 'The delisting', 'Hope rekindled', 'KQ 2.0'].map((t, n) => `<a href="#through-the-turbulence" data-to="a${n + 1}" style="font-size:14px;color:var(--soft);padding:4px 0">${n + 1} · ${t}</a>`).join('');
document.querySelectorAll('#toc a').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); $(a.dataset.to).scrollIntoView({ behavior: 'smooth' }); }));

// section view
function showSection(id) {
  const parent = parentOf(id); const isSub = parent.id !== id;
  $('secTitle').textContent = nameOf(id);
  $('secLine').textContent = isSub ? 'Part of ' + parent.name + '. ' + parent.line : parent.line;
  $('secTabs').innerHTML = parent.subs.length ? [`<a class="pill ${!isSub ? 'dark' : ''}" href="#${parent.id}">All ${esc(parent.name)}</a>`].concat(parent.subs.map((x) => `<a class="pill ${x.id === id ? 'dark' : ''}" href="#${x.id}">${esc(x.name)} <span style="opacity:.6">${countFor(x.id)}</span></a>`)).join('') : '';
  const list = ISSUES.filter((i) => i.tags.includes(id));
  $('secList').innerHTML = list.length ? `<div class="list">${list.map(item).join('')}</div>` : `<div class="empty"><h2 class="h" style="font-size:30px">The first ${esc(nameOf(id))} issue is in preparation.</h2><p style="color:var(--soft);margin:10px auto 20px;max-width:480px">Subscribers receive it as soon as it is published.</p><a class="pill dark cap" href="#subscribe">Subscribe</a></div>`;
}

// search
function runSearch(q) {
  q = q.trim().toLowerCase();
  const hits = q ? ISSUES.filter((i) => [i.title, i.sub, i.dek, i.kicker, i.by, ...i.tags.map(nameOf)].join(' ').toLowerCase().includes(q)) : ISSUES;
  $('qCount').textContent = q ? hits.length + (hits.length === 1 ? ' issue' : ' issues') + ' for “' + q + '”' : 'All ' + ISSUES.length + ' issues';
  $('qList').innerHTML = hits.length ? hits.map(item).join('') : `<div class="empty"><p style="margin:0">Nothing yet on that subject. Try a section name, a company or a country.</p></div>`;
}
$('searchForm').addEventListener('submit', (e) => { e.preventDefault(); $('q2').value = $('q').value; location.hash = 'search'; runSearch($('q').value); });
$('q2').addEventListener('input', () => runSearch($('q2').value));

// subscribe forms (completed on Beehiiv)
document.querySelectorAll('form.sub').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = f.querySelector('.ok');
  const email = f.querySelector('input[type=email]').value.trim();
  if (!API) { ok.textContent = 'Subscriptions open when the site launches.'; return; }
  ok.textContent = 'Subscribing…';
  fetch(API + '/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, source: location.hash.slice(1) || 'home' }) })
    .then((r) => r.json().then((j) => ({ r, j })))
    .then(({ r, j }) => { ok.textContent = r.ok ? 'Welcome to The Bourse. Check your inbox.' : (j.error || 'That didn’t work. Please try again.'); if (r.ok) f.reset(); })
    .catch(() => { ok.textContent = 'That didn’t work. Please try again in a moment.'; });
}));

document.getElementById('raiseForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, ok = document.getElementById('raiseOk');
  if (!API) { ok.textContent = 'Introductions open when the site launches.'; return; }
  const data = Object.fromEntries(new FormData(f).entries());
  ok.textContent = 'Sending…';
  fetch(API + '/raise', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    .then((r) => { ok.textContent = r.ok ? 'Thank you. We’ll be in touch shortly.' : 'That didn’t go through. Please try again.'; if (r.ok) f.reset(); })
    .catch(() => { ok.textContent = 'That didn’t go through. Please try again.'; });
});
// menu
const panel = $('panel'), menuBtn = $('menuBtn');
const setMenu = (open) => { panel.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
menuBtn.addEventListener('click', () => setMenu(!panel.classList.contains('open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// router
const VIEWS = { home: 'v-home', about: 'v-about', 'reading-list': 'v-reading-list', episodes: 'v-episodes', 'through-the-turbulence': 'v-article', search: 'v-search', raise: 'v-raise' };
function route() {
  const h = location.hash.slice(1);
  if (h === 'raise-form') { if (!document.getElementById('v-raise').classList.contains('on')) { location.hash = 'raise'; setTimeout(() => document.getElementById('raise-form').scrollIntoView(), 50); } setMenu(false); return; }
  if (h === 'subscribe' || h === 'all') { setMenu(false); if (!document.getElementById('v-home').classList.contains('on') && h === 'all') { location.hash = 'home'; } return; }
  if (h.startsWith('p-')) { document.querySelectorAll('.view').forEach((v) => v.classList.toggle('on', v.id === 'v-post')); setMenu(false); window.scrollTo(0, 0); showPost(h.slice(2)); return; }
  let view = VIEWS[h] || (allIds.includes(h) ? 'v-section' : 'v-home');
  if (view === 'v-section') showSection(h);
  if (view === 'v-search') runSearch($('q2').value);
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('on', v.id === view));
  setMenu(false);
  window.scrollTo(0, 0);
  document.title = (view === 'v-home' ? 'The Bourse, Stay Curious' : (view === 'v-section' ? nameOf(h) : (document.querySelector('#' + view + ' h1') || {}).textContent) + ' — The Bourse');
}
addEventListener('hashchange', route);
route();


// ---- Beehiiv: live posts and subscriptions (active when <meta name="bourse-api"> is set) ----
const TAGMAP = { 'finance': 'finance', 'economics': 'economics', 'political economics': 'political-economics', 'geoeconomics': 'geoeconomics', 'geo economics': 'geoeconomics', 'business & investments': 'business-investments', 'business and investments': 'business-investments', 'deals': 'deals', 'companies': 'companies', 'case studies': 'case-studies', 'case study': 'case-studies', 'leaders': 'leaders', 'industries': 'industries', 'industry': 'industries' };
const PARENT = { 'political-economics': 'economics', 'geoeconomics': 'economics', 'deals': 'business-investments', 'companies': 'business-investments' };
const FALLBACK_IMG = ['img/market.jpg', 'img/retail-aisle.jpg', 'img/servers.jpg', 'img/johannesburg.jpg', 'img/lagos.jpg'];
const fmtDate = (t) => new Date(t * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/(\d+) (\w+) (\d+)/, '$2 $1, $3');
function fromBeehiiv(p, n) {
  const tags = [];
  (p.tags || []).forEach((t) => { const id = TAGMAP[String(t).toLowerCase().trim()]; if (id && !tags.includes(id)) { tags.push(id); if (PARENT[id] && !tags.includes(PARENT[id])) tags.push(PARENT[id]); } });
  const sub = tags.find((t) => PARENT[t]);
  const top = tags.find((t) => !PARENT[t]);
  const kicker = tags.includes('case-studies') ? 'Case Study' : sub ? nameOf(PARENT[sub]) + ' · ' + nameOf(sub) : top ? nameOf(top) : 'The Bourse';
  return { title: p.title, short: p.title.split(':')[0], sub: p.subtitle || '', dek: p.subtitle || '', kicker, tags, slug: p.slug,
    date: fmtDate(p.date), min: p.minutes ? p.minutes + ' min' : '', by: (p.authors || []).join(', ') || 'The Bourse',
    img: p.thumbnail || FALLBACK_IMG[n % FALLBACK_IMG.length], alt: p.title, href: '#p-' + p.slug, ext: false, web: p.web_url, featured: (p.tags || []).some((t) => /^featured$/i.test(t)) };
}
async function loadLive() {
  if (!API) return;
  try {
    const r = await fetch(API + '/posts');
    if (!r.ok) return;
    const j = await r.json();
    if (!j.posts || !j.posts.length) return;
    let list = j.posts.map(fromBeehiiv);
    const f = list.findIndex((i) => i.featured);
    if (f > 0) list = [list[f]].concat(list.filter((_, k) => k !== f));
    ISSUES = list;
    renderData();
    route();
  } catch (e) { /* keep the built-in issues */ }
}
async function showPost(slug) {
  const known = ISSUES.find((i) => i.slug === slug);
  $('pKicker').textContent = known ? known.kicker : '';
  $('pTitle').textContent = known ? known.title : '';
  $('pSub').textContent = known ? known.sub : '';
  $('pMeta').textContent = known ? [known.by, known.date, known.min && known.min + ' read'].filter(Boolean).join(' · ') : '';
  $('pFig').innerHTML = known ? `<img src="${esc(known.img)}" alt="${esc(known.alt)}" style="aspect-ratio:21/9">` : '';
  $('pBody').innerHTML = '<p class="m">Loading…</p>';
  $('pOrig').textContent = '';
  if (!API) { $('pBody').innerHTML = '<p class="m">Connect the website to Beehiiv to show this issue here.</p>'; return; }
  try {
    const r = await fetch(API + '/post?slug=' + encodeURIComponent(slug));
    if (!r.ok) throw new Error(r.status);
    const p = await r.json();
    const i = fromBeehiiv(p, 0);
    $('pKicker').textContent = i.kicker; $('pTitle').textContent = i.title; $('pSub').textContent = i.sub;
    $('pMeta').textContent = [i.by, i.date, i.min && i.min + ' read'].filter(Boolean).join(' · ');
    if (p.thumbnail) $('pFig').innerHTML = `<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" style="aspect-ratio:21/9">`;
    $('pBody').innerHTML = p.html || '<p>This issue has no web version yet.</p>';
    $('pOrig').innerHTML = p.web_url ? `Also published in The Bourse newsletter. <a class="k" style="text-decoration:underline" href="${esc(p.web_url)}">View on Beehiiv ↗</a>` : '';
    document.title = i.title + ' — The Bourse';
  } catch (e) {
    $('pBody').innerHTML = `<p>This issue could not be loaded.</p>` + (known && known.web ? `<p><a class="k" href="${esc(known.web)}">Read it on Beehiiv ↗</a></p>` : '');
  }
}
loadLive();

// header + reading progress
const header = $('top'), prog = $('progress');
addEventListener('scroll', () => {
  header.classList.toggle('scrolled', scrollY > 8);
  const art = $('v-article').classList.contains('on') ? $('v-article') : $('v-post');
  if (art.classList.contains('on')) { const r = art.getBoundingClientRect(); prog.style.width = Math.min(100, Math.max(0, -r.top / (r.height - innerHeight) * 100)) + '%'; } else prog.style.width = 0;
}, { passive: true });
}
