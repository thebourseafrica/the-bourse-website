{
const BH = 'https://bourse-newsletter.beehiiv.com/';
const API = (document.querySelector('meta[name=bourse-api]') || {}).content || '';
const SECTIONS = [
  { id: 'finance', name: 'Finance', line: 'Capital, credit and the institutions that move money.', subs: [] },
  { id: 'economics', name: 'Economies', line: 'How economies grow, stall and are governed.', subs: [{ id: 'political-economics', name: 'Political Economics' }, { id: 'geoeconomics', name: 'GeoEconomics' }] },
  { id: 'business-investments', name: 'Business & Investments', line: 'The companies, the deals and the money behind them.', subs: [{ id: 'deals', name: 'Deals' }, { id: 'companies', name: 'Companies' }] },
  { id: 'industries', name: 'Industries', line: 'The sectors reshaping emerging economies, from retail to technology.', subs: [] },
  { id: 'case-studies', name: 'Case Studies', line: 'The definitive stories of companies and institutions that shaped their markets.', subs: [] },
  { id: 'leaders', name: 'Leaders', line: 'The people who run institutions, and how they decide.', subs: [] }
];
const LOCAL = [
  { title: 'Built to Plan: Rwanda at 31', short: 'Built to Plan', slug: 'built-to-plan', sub: 'What Rwanda’s execution can teach leaders, and where a well-run plan reaches its limits', dek: 'Rwanda has rebuilt itself faster and more steadily than almost any economy of our time. The goals that remain are ones no ministry can order into being.', kicker: 'Economies', tags: ['economics', 'political-economics'], date: 'Dec 9, 2026', min: '11 min', by: 'Easter Fanning', img: 'img/rw-card.svg', alt: 'Rwanda’s income per person from 1990, projected to 2050', href: '/rwanda.html', ext: false }
];
let ISSUES = LOCAL.concat([
  { title: 'The Coca-Cola Machine: How the World’s Biggest Beverage Brand Stays Undefeated', short: 'The Coca-Cola Machine', slug: 'the-coca-cola-machine-how-the-world-s-biggest-beverage-brand-stays-undefeated', sub: 'Tell me of a place on this planet where I cannot find Coke', dek: 'How bottlers, brands and distribution keep the world’s biggest beverage company undefeated.', kicker: 'Case Study', tags: ['case-studies', 'business-investments', 'companies'], date: 'Mar 6, 2025', min: '8 min', by: 'The Bourse Africa, Easter Fanning & Joseph Karobio', img: 'img/coke.jpg', alt: 'A bottle of Coca-Cola', href: BH + 'p/the-coca-cola-machine-how-the-world-s-biggest-beverage-brand-stays-undefeated', ext: true },
  { title: 'How AI Is Transforming Africa', short: 'How AI Is Transforming Africa', slug: 'how-ai-is-transforming-africa', sub: 'AI in Africa means more than just ChatGPT', dek: 'From health and agriculture to payments and education: solutions built for local problems.', kicker: 'Industries', tags: ['industries'], date: 'Jan 26, 2025', min: '9 min', by: 'The Bourse Africa & Easter Fanning', img: 'img/servers.jpg', alt: 'Server racks', href: BH + 'p/how-ai-is-transforming-africa', ext: true },
  { title: 'From Empty Aisles to Packed Shelves: Kenya’s Retail Revolution', short: 'From Empty Aisles to Packed Shelves', slug: 'from-empty-aisles-to-packed-shelves-kenya-s-retail-revolution', sub: 'The Retail Phoenix is Rising', dek: 'After Nakumatt and Tuskys fell, Naivas and Carrefour rose — and Quickmart, China Square and Panda Mart followed.', kicker: 'Industries', tags: ['industries'], date: 'Jan 11, 2025', min: '11 min', by: 'The Bourse Africa & Easter Fanning', img: 'img/retail-aisle.jpg', alt: 'A supermarket aisle', href: BH + 'p/from-empty-aisles-to-packed-shelves-kenya-s-retail-revolution', ext: true },
  { title: 'The Middle Class is Growing, But Is it Really?', short: 'The Middle Class is Growing, But Is it Really?', slug: 'the-middle-class-is-growing-but-is-it-really', sub: 'Does the growth we are seeing mean anything?', dek: 'Kenya’s middle class drives consumption and start-ups — but inflation and inequality dilute its gains.', kicker: 'Economies', tags: ['economics'], date: 'Jan 3, 2025', min: '8 min', by: 'Easter Fanning', u: '1741991110666-88115e724741', img: 'img/market.jpg', alt: 'Nairobi on a clear day', href: BH + 'p/the-middle-class-is-growing-but-is-it-really', ext: true },
  { title: 'Through the Turbulence', short: 'Through the Turbulence', slug: 'through-the-turbulence', sub: 'A Narrative of Hope for Kenya Airways', dek: 'From East African Airways in 1946 to privatisation, a debt-funded expansion, a planned delisting — and the first operating profit in a decade.', kicker: 'Case Study', tags: ['case-studies', 'finance'], date: 'Apr 12, 2024', min: '9 min', by: 'Easter Fanning', u: '1784672734342-a4b8d144c719', img: 'img/kq-wing.jpg', alt: 'An aircraft wing against a sunset sky', href: '#through-the-turbulence', ext: false }
]);
const BUNDLED = ISSUES.slice(LOCAL.length);
// ---- Photography: very high-res, served by Unsplash's image CDN in modern formats ----
const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${w > 2000 ? 72 : 80}`;
const SRCSET = (id) => [1080, 1600, 2400, 3200].map((w) => U(id, w) + ' ' + w + 'w').join(', ');
const SECIMG = { finance: '1637459296722-21d4d4413053', economics: '1678182451047-196f22a4143e', 'business-investments': '1610374792793-f016b77ca51a', industries: '1748944078380-3d12ffee7378', 'case-studies': '1593182440709-4b7b56482c55', leaders: '1542744173-8e7e53415bb0' };
const pic = (i, sizes) => i.u ? `src="${U(i.u, 900)}" srcset="${[600, 900, 1400].map((w) => U(i.u, w) + ' ' + w + 'w').join(', ')}" sizes="${sizes || '(max-width:900px) 80vw, 25vw'}"` : `src="${esc(i.img)}"`;
// ---- Hero photography: free, high-resolution views of Africa's capital cities, drawn at random on every visit from Wikimedia Commons.
// The five curated Unsplash photographs below open the show and stand in if the live pool cannot be reached. ----
const CAPITALS = ['Algiers', 'Luanda', 'Cotonou', 'Gaborone', 'Ouagadougou', 'Bujumbura', 'Praia', 'Yaoundé', 'Bangui', "N'Djamena", 'Moroni', 'Kinshasa', 'Brazzaville', 'Djibouti', 'Cairo', 'Malabo', 'Asmara', 'Mbabane', 'Addis Ababa', 'Libreville', 'Banjul', 'Accra', 'Conakry', 'Bissau', 'Abidjan', 'Nairobi', 'Maseru', 'Monrovia', 'Tripoli', 'Antananarivo', 'Lilongwe', 'Bamako', 'Nouakchott', 'Port Louis', 'Rabat', 'Maputo', 'Windhoek', 'Niamey', 'Abuja', 'Kigali', 'São Tomé', 'Dakar', 'Victoria, Seychelles', 'Freetown', 'Mogadishu', 'Pretoria', 'Cape Town', 'Juba', 'Khartoum', 'Dodoma', 'Lomé', 'Tunis', 'Kampala', 'Lusaka', 'Harare'];
const CITIES = [
  { name: 'Nairobi', id: '1693902997450-7e912c0d3554', alt: 'Nairobi’s skyline around the Kenyatta International Convention Centre' },
  { name: 'Kigali', id: '1708772565588-33785e13aa46', alt: 'Kigali spread across its hills' },
  { name: 'Cape Town', id: '1585061528750-3baca2cb6a10', alt: 'Cape Town from the air, beneath Table Mountain' },
  { name: 'Cairo', id: '1634154955216-0a8455e2fb15', alt: 'Cairo and the Nile at sunset' },
  { name: 'Addis Ababa', id: '1686143293611-85158a1a9370', alt: 'Towers on Churchill Avenue, Addis Ababa' }
];
// ---- The BOB (Bourse Order Book). Codes are African gemstones; add new deals here. revenue: null shows "On request". ----
const DEALS = [
  { code: 'Tiger’s Eye', ref: 'BOB-001', color: '#B07A2C', industry: 'Agriculture & food: poultry and wagyu beef', amount: '$50M', terms: '70% equity · 30% debt', revenue: null, scale: 'Poultry capacity of 15,000 a week; wagyu already exported to premium markets', region: 'Southern Africa', use: 'Buy out existing investors ahead of a scale-up', why: 'Affordable local protein and food security' },
  { code: 'Tsavorite', ref: 'BOB-002', color: '#1F8A4C', industry: 'Mobility & travel tech: bus, rail and flight booking', amount: '$250k', terms: 'Pre-Series A', revenue: null, scale: 'Team of 52 across five African markets; 120+ bus operators on the platform', region: 'East Africa' },
  { code: 'Tanzanite', ref: 'BOB-003', color: '#4B4FA8', industry: 'E-commerce utilities: cooking gas (LPG) and water delivery', amount: '$150k', terms: 'Bridge', revenue: null, scale: 'Network of micro-fulfilment hubs serving Nairobi', region: 'East Africa' }
];
// ---- Upcoming events. Add one as { date: 'Thu 18 Mar 2027', title: '…', place: 'Nairobi', href: 'https://…' } ----
const EVENTS = [];
const CONTACT = 'thebourseafrica@gmail.com';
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

const item = (i) => `<a class="item" ${lnk(i)}><img ${pic(i, '120px')} alt="" loading="lazy"><span style="display:flex;flex-direction:column;gap:5px"><span class="cap k" style="font-size:11px">${esc(i.kicker)}</span><span class="h" style="font-size:23px;line-height:1.15">${esc(i.title)}</span><span style="font-size:16px;font-style:italic;color:var(--mute)">${esc(i.sub)}</span><span class="m" style="font-size:12px">${esc(i.by)}</span></span><span class="m meta" style="text-align:right">${esc(i.date)}<br>${esc(i.min)}${i.ext ? ' · Beehiiv ↗' : ''}</span></a>`;
function renderData() {
drawPanel();
$('latest').innerHTML = ISSUES.slice(0, 4).map((i) => `<a class="lcard" ${lnk(i)}><span class="ph"><img ${pic(i)} alt="${esc(i.alt)}" loading="lazy"><span class="tag">${esc(i.kicker)}</span></span><span class="m meta">${esc(i.date)}${i.min ? ' · ' + esc(i.min) + ' read' : ''}</span><h3 class="h">${esc(i.short)}</h3><p>${esc(i.dek)}</p></a>`).join('');
const cs = ISSUES.filter((i) => i.tags.includes('case-studies')).slice(0, 3);
$('cases').innerHTML = cs.map((i) => `<a ${lnk(i)} style="display:flex;flex-direction:column;gap:12px"><img ${pic(i, '(max-width:900px) 90vw, 30vw')} alt="${esc(i.alt)}" style="aspect-ratio:4/3" loading="lazy"><span class="cap" style="color:#BDB5AA;font-size:11px">${esc(i.date)} · ${esc(i.min)}</span><span class="h" style="font-size:28px;line-height:1.1">${esc(i.short)}</span><span style="font-style:italic;color:#D9D1C2">${esc(i.sub)}</span></a>`).join('') +
  (false ? `<div style="display:flex;flex-direction:column;gap:12px"><div style="aspect-ratio:4/3;border-radius:12px;border:1px dashed #5E5852;display:flex;align-items:center;justify-content:center"><span class="cap" style="color:#8A837B">In preparation</span></div><span class="cap" style="color:#BDB5AA;font-size:11px">Announced March 2025</span><span class="h" style="font-size:28px;line-height:1.1">Rwanda — Phoenix</span><span style="font-style:italic;color:#D9D1C2">Announced in The Coca-Cola Machine issue.</span></div>` : '');
const arts = (n) => n === 0 ? 'Coming soon' : n + (n === 1 ? ' article' : ' articles');
$('explore').innerHTML = SECTIONS.map((x, n) => `<div class="tile2"><img src="${U(SECIMG[x.id], 900)}" srcset="${[600, 900, 1400].map((w) => U(SECIMG[x.id], w) + ' ' + w + 'w').join(', ')}" sizes="(max-width:900px) 92vw, 33vw" alt="" loading="lazy"><a class="cover" href="#${x.id}" aria-label="${esc(x.name)}"></a><div class="in"><div class="top"><span>0${n + 1}</span><span class="cnt">${arts(countFor(x.id))}</span></div><div><h3 class="h">${esc(x.name)}</h3><p>${esc(x.line)}</p>${x.subs.length ? `<div class="subs">${x.subs.map((y) => `<a href="#${y.id}">${esc(y.name)}</a>`).join('')}</div>` : ''}</div></div></div>`).join('');
const groups = SECTIONS.filter((x) => countFor(x.id) > 0);
$('artIndex').innerHTML = groups.map((x) => `<button type="button" data-go="g-${x.id}">${esc(x.name)} <i>${countFor(x.id)}</i></button>`).join('');
$('artGroups').innerHTML = groups.map((x, n) => { const subs = x.subs.filter((y) => countFor(y.id) > 0); return `<section class="agrp" id="g-${x.id}"><div class="agrp-h"><span class="n">0${n + 1}</span><h2 class="h"><a href="#${x.id}">${esc(x.name)}</a></h2><p>${esc(x.line)}</p>${subs.length ? `<div class="chips">${subs.map((y) => `<a href="#${y.id}">${esc(y.name)} · ${countFor(y.id)}</a>`).join('')}</div>` : ''}</div><div class="list">${ISSUES.filter((i) => i.tags.includes(x.id)).map(item).join('')}</div></section>`; }).join('');
}
renderData();

$('shares').innerHTML = [['Government of Kenya', 48.9], ['KQ Lenders 2017 (bank consortium)', 38.1], ['KLM (Royal Dutch Airlines)', 7.8], ['Minority shareholders (via the NSE)', 2.8], ['Employee Share Ownership Plan', 2.4]].map(([l, v], n) => `<div class="bar-row"><div>${esc(l)}<div class="track"><i style="width:${v}%;${n ? '' : 'background:var(--ox)'}"></i></div></div><div style="text-align:right;font-weight:600">${v}%</div></div>`).join('');
$('toc').innerHTML = ['A bit of history', 'The birth of Kenya Airways', 'KQ takes off', 'The start of turbulence', 'The delisting', 'Hope rekindled', 'KQ 2.0'].map((t, n) => `<a href="#through-the-turbulence" data-to="a${n + 1}" style="font-size:14px;color:var(--soft);padding:4px 0">${n + 1} · ${t}</a>`).join('');
document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (g) { const el = $(g.dataset.go); scrollTo({ top: el.getBoundingClientRect().top + scrollY - 84, behavior: 'smooth' }); } });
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

// ---- photos with data-u ----
document.querySelectorAll('img[data-u]').forEach((im) => { im.srcset = SRCSET(im.dataset.u); im.sizes = '100vw'; im.src = U(im.dataset.u, 1600); });

// ---- city stage: a new capital-city view every two seconds; no photograph repeats within ten minutes ----
(function stage() {
  const st = $('stage'); if (!st) return;
  const bars = $('cities'); if (bars) bars.remove();
  st.removeAttribute('aria-roledescription');
  const WINDOW = 10 * 60 * 1000, DWELL = 2000, LS = 'bourse-hero-recent';
  const strip = (h) => { const d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent.replace(/\s+/g, ' ').trim(); };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // photographs shown in the last ten minutes, kept across page loads so a refresh does not bring them back
  let recent = {};
  try { recent = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { recent = {}; }
  const now = Date.now();
  Object.keys(recent).forEach((k) => { if (now - recent[k] > WINDOW) delete recent[k]; });
  const mark = (k) => { recent[k] = Date.now(); try { localStorage.setItem(LS, JSON.stringify(recent)); } catch (e) {} };
  const fresh = (k) => !recent[k] || Date.now() - recent[k] > WINDOW;
  const seed = shuffle(CITIES.map((c) => ({ city: c.name, alt: c.alt, src: U(c.id, 1600), srcset: SRCSET(c.id), credit: 'Unsplash (Unsplash Licence)', key: c.id })));
  const queue = [], seen = new Set();
  let order = shuffle(CAPITALS.slice()), oi = 0, busy = false;
  // free photographs from Wikimedia Commons: views and skylines only, 3,000 px wide or more, landscape.
  // Wikimedia serves hotlinked thumbnails only at its standard widths (1920 and 3840 here), so no other size is asked for.
  const TERMS = ['skyline', 'cityscape', 'panorama', 'aerial view', 'downtown', 'city view'];
  const VIEW = /(skyline|cityscape|panoram|aerial|view|vue|vista|downtown|waterfront|city ?cent|cbd|skyscraper|overlook|from above|from the hill|drone)/i;
  const AVOID = /(map|flag|logo|seal|coat of arms|portrait|interior|museum|statue|people|crowd|plan|diagram|stamp|poster)/i;
  const fromCommons = (city) => fetch('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', origin: '*', generator: 'search', gsrnamespace: '6', gsrlimit: '50', gsrsearch: `${city} ${TERMS[Math.floor(Math.random() * TERMS.length)]} filew:>2999 filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1920', iiextmetadatafilter: 'Artist|LicenseShortName' }))
    .then((r) => r.json()).then((j) => Object.values((j.query || {}).pages || {}).map((p) => {
      const ii = (p.imageinfo || [])[0]; if (!ii || !ii.thumburl || ii.mime !== 'image/jpeg' || !VIEW.test(p.title) || AVOID.test(p.title)) return null;
      const r = ii.width / ii.height; if (ii.width < 3000 || r < 1.3 || r > 2.4) return null;
      const m = ii.extmetadata || {}, big = ii.width >= 3840 ? ', ' + ii.thumburl.replace('/1920px-', '/3840px-') + ' 3840w' : '';
      return { city, alt: 'A view of ' + city, src: ii.thumburl, srcset: ii.thumburl + ' 1920w' + big, credit: [strip((m.Artist || {}).value), strip((m.LicenseShortName || {}).value)].filter(Boolean).join(', ') + ' (Wikimedia Commons)', page: ii.descriptionurl, key: p.title };
    }).filter(Boolean));
  const refill = () => {
    if (busy || queue.length > 20) return; busy = true;
    const batch = []; for (let k = 0; k < 8; k++) { batch.push(order[oi % order.length]); oi++; if (oi % order.length === 0) order = shuffle(order); }
    Promise.allSettled(batch.map((c) => fromCommons(c).then((xs) => shuffle(xs).slice(0, 10))))
      .then((rs) => { rs.forEach((r) => { if (r.status === 'fulfilled') r.value.forEach((x) => { if (!seen.has(x.key) && fresh(x.key)) { seen.add(x.key); queue.push(x); } }); }); shuffle(queue); busy = false; }, () => { busy = false; });
  };
  // photo credits are not shown on the photograph; the licences are honoured on a credits list in the footer
  const CREDITS = [];
  const credit = (x) => { if (!CREDITS.some((c) => c.key === x.key)) CREDITS.unshift(x); };
  const slides = $('slides');
  slides.innerHTML = '<figure class="slide on"><img alt="" fetchpriority="high"></figure><figure class="slide"><img alt=""></figure>';
  const figs = [...slides.querySelectorAll('.slide')];
  const show = (fig, x) => { const im = fig.querySelector('img'); im.sizes = '100vw'; im.srcset = x.srcset; im.src = x.src; im.alt = x.alt; };
  const WORDS = ['market', 'industry', 'company', 'founder', 'investor'];
  const h1 = st.querySelector('h1');
  h1.setAttribute('aria-label', 'Every market has a story.');
  h1.innerHTML = '<span aria-hidden="true"><span class="l1">Every <span class="rot"><span class="rw">market</span></span></span><br>has a story.</span>';
  const rot = h1.querySelector('.rot'), w = h1.querySelector('.rw');
  let wi = 0;
  const swap = () => { const t = WORDS[++wi % WORDS.length]; rot.classList.add('out'); setTimeout(() => { w.textContent = t; rot.classList.remove('out'); }, 420); };
  const pick = () => { while (queue.length) { const x = queue.shift(); if (fresh(x.key)) return x; } while (seed.length) { const x = seed.shift(); if (fresh(x.key)) return x; } return null; };
  let cur = 0, timer = 0;
  const first = pick() || CITIES.map((c) => ({ city: c.name, alt: c.alt, src: U(c.id, 1600), srcset: SRCSET(c.id), credit: 'Unsplash (Unsplash Licence)', key: c.id }))[0];
  show(figs[0], first); mark(first.key); credit(first);
  const paused = () => document.hidden || (st.contains(document.activeElement) && document.activeElement.tagName === 'INPUT');
  const tick = () => { clearTimeout(timer); timer = setTimeout(step, DWELL); };
  const step = () => {
    refill();
    if (paused()) return tick();
    const x = pick();
    if (!x) return tick(); // nothing new yet: hold the current view rather than repeat one
    const fig = figs[1 - cur], im = fig.querySelector('img');
    show(fig, x);
    const ready = im.decode ? im.decode() : Promise.resolve();
    // a photo that fails to load is skipped at once and the next one tried
    ready.then(() => { swap(); mark(x.key); credit(x); fig.classList.add('on'); figs[cur].classList.remove('on'); cur = 1 - cur; tick(); }, () => { seen.add(x.key); clearTimeout(timer); timer = setTimeout(step, 60); });
  };
  refill();
  tick();
  // footer: photo credits
  const nav = document.querySelector('footer nav');
  if (nav) {
    const a = document.createElement('a'); a.href = '#home'; a.textContent = 'Photo credits'; nav.appendChild(a);
    const dlg = document.createElement('dialog'); dlg.className = 'credits'; document.body.appendChild(dlg);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      dlg.innerHTML = `<div class="credits-h"><h2 class="h">Photo credits</h2><button class="pill" type="button" autofocus>Close</button></div><p class="m">Photographs of African capitals shown on this page in your visit, most recent first. All are free to use under the licences given.</p><ol>${CREDITS.map((c) => `<li><b>${esc(c.city)}</b> · ${c.page ? `<a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.credit)}</a>` : esc(c.credit)}</li>`).join('')}</ol>`;
      dlg.querySelector('button').addEventListener('click', () => dlg.close());
      dlg.showModal();
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }
})();

// ---- The BOB ----
const gem = (d) => `<span class="gem" style="background:${d.color}"></span>`;
$('bobMini').innerHTML = DEALS.map((d) => `<span class="bm">${gem(d)}<span><span class="h" style="display:block">${esc(d.code)}</span><span class="m">${esc(d.industry.split(':')[0])} · ${esc(d.region)}</span></span><span class="amt">${esc(d.amount)}</span></span>`).join('');
const row = (k, v) => `<dt>${k}</dt><dd${v ? '' : ' class="na"'}>${v ? esc(v) : 'On request'}</dd>`;
$('bobList').innerHTML = DEALS.map((d) => `<article class="deal"><div class="deal-top"><span class="deal-code">${gem(d)}<span class="h">${esc(d.code.toUpperCase())}</span></span><span class="ref">${esc(d.ref)}</span></div><div class="deal-amt"><span class="h">${esc(d.amount)}</span><span class="m">${esc(d.terms)}</span></div><dl>${row('Industry', d.industry)}${row('Revenue', d.revenue)}${row('Scale', d.scale)}${row('Region', d.region)}${d.use ? row('Use of funds', d.use) : ''}${d.why ? row('Why it matters', d.why) : ''}</dl><button class="pill cap" type="button" data-deal="${esc(d.code)}">Request an introduction</button></article>`).join('');
$('dealPick').innerHTML = DEALS.map((d) => `<label><input type="checkbox" name="deals" value="${esc(d.code)}"><span>${gem(d)}${esc(d.code)}</span></label>`).join('');

// ---- events ----
$('eventList').innerHTML = EVENTS.length ? EVENTS.map((e) => `<a class="ev" href="${esc(e.href || '#events')}"><span class="d">${esc(e.date)}</span><span><span class="h">${esc(e.title)}</span><span class="m" style="display:block">${esc(e.place || '')}</span></span><span class="pill cap">Details</span></a>`).join('')
  : `<div class="evempty"><div><h3 class="h">Our next gatherings are being planned.</h3><p class="m" style="margin:10px 0 0;font-size:15px">Dates are announced here, and to subscribers first.</p></div><form class="sub" style="display:flex;flex-direction:column;gap:8px"><div class="inrow light"><label for="e4" class="sr">Email address</label><input id="e4" type="email" required placeholder="Email address" autocomplete="email"><button class="pill dark cap" style="height:46px">Notify me</button></div><span class="ok" aria-live="polite"></span></form></div>`;
$('eventsHome').innerHTML = `<a href="#events" style="display:flex;justify-content:space-between;gap:16px;align-items:center"><span><span class="cap m" style="display:block;margin-bottom:6px">Upcoming events</span><span class="h" style="font-size:22px">${EVENTS.length ? esc(EVENTS[0].title) + ' · ' + esc(EVENTS[0].date) : 'Next dates announced to subscribers first'}</span></span><span>→</span></a>`;

// ---- Bourse Ventures + event forms ----
const vf = $('ventureForm');
const setMode = (m) => { vf.dataset.mode = m; vf.querySelector(`input[name=type][value=${m}]`).checked = true; };
setMode('raise');
vf.querySelectorAll('input[name=type]').forEach((r) => r.addEventListener('change', () => setMode(r.value)));
document.addEventListener('click', (e) => {
  const d = e.target.closest('[data-deal]'), m = e.target.closest('[data-mode]');
  if (d) { setMode('invest'); vf.querySelectorAll('input[name=deals]').forEach((c) => { if (c.value === d.dataset.deal) c.checked = true; }); if (location.hash === '#ventures-form') route(); else location.hash = 'ventures-form'; }
  else if (m) setMode(m.dataset.mode);
});
const LABELS = { type: 'Enquiry', name: 'Name', email: 'Email', company: 'Company', website: 'Website', firm: 'Firm', investor_type: 'Investor type', industry: 'Industry', country: 'Country', stage: 'Stage', amount: 'Amount raising', instrument: 'Instrument', revenue: 'Annual revenue', pitch: 'The business and the raise', deck: 'Deck', ticket: 'Typical ticket', focus: 'Focus', deals: 'Deals of interest', date: 'Event date', services: 'Services', note: 'Note' };
const KIND = { raise: 'Raising capital', invest: 'Investor', events: 'Event services' };
const shown = (el) => (el.type === 'checkbox' ? el.closest('label') : el).offsetParent !== null;
document.querySelectorAll('form[data-kind]').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = f.querySelector('.ok');
  f.querySelectorAll('.bad').forEach((el) => el.classList.remove('bad'));
  const bad = [...f.querySelectorAll('[required]')].filter((el) => shown(el) && (el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()))));
  if (bad.length) { bad.forEach((el) => el.classList.add('bad')); bad[0].focus(); ok.textContent = 'Please complete the highlighted fields.'; return; }
  const data = { type: f.dataset.kind === 'events' ? 'events' : f.dataset.mode };
  [...f.elements].forEach((el) => { if (!el.name || el.name === 'type' || el.name === 'agree' || !shown(el)) return; if (el.type === 'checkbox') { if (el.checked) (data[el.name] = data[el.name] || []).push(el.value); } else if (el.value.trim()) data[el.name] = el.value.trim(); });
  const mail = () => {
    const body = Object.entries(data).map(([k, v]) => (LABELS[k] || k) + ': ' + (k === 'type' ? KIND[v] : [].concat(v).join(', '))).join('\n');
    location.href = `mailto:${CONTACT}?subject=${encodeURIComponent((data.type === 'events' ? 'Event enquiry' : 'Bourse Ventures · ' + KIND[data.type]) + ' — ' + data.name)}&body=${encodeURIComponent(body)}`;
    ok.textContent = 'Your email app has opened with your details. Press send and we’ll take it from there.';
  };
  if (!API) { mail(); return; }
  ok.textContent = 'Sending…';
  fetch(API + '/raise', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    .then((r) => { if (r.status === 503) return mail(); if (!r.ok) throw new Error(r.status); ok.textContent = 'Thank you. We’ll be in touch personally.'; f.reset(); if (f === vf) setMode(data.type); })
    .catch(() => { ok.textContent = 'That didn’t go through. Please try again, or email ' + CONTACT + '.'; });
}));
document.querySelectorAll('.inp').forEach((el) => el.addEventListener('input', () => el.classList.remove('bad')));
document.querySelectorAll('.agree input').forEach((el) => el.addEventListener('change', () => el.classList.remove('bad')));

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

// menu
const panel = $('panel'), menuBtn = $('menuBtn');
const setMenu = (open) => { panel.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
menuBtn.addEventListener('click', () => setMenu(!panel.classList.contains('open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// router
const VIEWS = { home: 'v-home', about: 'v-about', articles: 'v-articles', episodes: 'v-episodes', 'through-the-turbulence': 'v-article', search: 'v-search', ventures: 'v-ventures', community: 'v-community' };
const ANCHORS = { 'ventures-form': 'ventures', bob: 'ventures', events: 'community', 'event-services': 'community', 'event-form': 'community' };
const ALIAS = { raise: 'ventures', 'raise-form': 'ventures-form', 'reading-list': 'articles', all: 'articles' };
const TITLES = { 'v-home': 'The Bourse, Stay Curious', 'v-ventures': 'Bourse Ventures — The Bourse', 'v-community': 'Community — The Bourse', 'v-articles': 'Articles — The Bourse' };
function route() {
  let h = location.hash.slice(1);
  if (ALIAS[h]) { h = ALIAS[h]; history.replaceState(null, '', '#' + h); }
  if (h === 'subscribe') { setMenu(false); return; }
  if (ANCHORS[h]) { const v = 'v-' + ANCHORS[h], el = $(h); document.querySelectorAll('.view').forEach((x) => x.classList.toggle('on', x.id === v)); setMenu(false); document.title = TITLES[v]; requestAnimationFrame(() => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 84, behavior: 'smooth' })); return; }
  if (h.startsWith('p-')) { document.querySelectorAll('.view').forEach((v) => v.classList.toggle('on', v.id === 'v-post')); setMenu(false); window.scrollTo(0, 0); showPost(h.slice(2)); return; }
  let view = VIEWS[h] || (allIds.includes(h) ? 'v-section' : 'v-home');
  if (view === 'v-section') showSection(h);
  if (view === 'v-search') runSearch($('q2').value);
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('on', v.id === view));
  setMenu(false);
  window.scrollTo(0, 0);
  document.title = TITLES[view] || ((view === 'v-section' ? nameOf(h) : (document.querySelector('#' + view + ' h1') || {}).textContent) + ' — The Bourse');
}
addEventListener('hashchange', route);
route();


// ---- Beehiiv: live posts and subscriptions (active when <meta name="bourse-api"> is set) ----
const TAGMAP = { 'finance': 'finance', 'economics': 'economics', 'economies': 'economics', 'economy': 'economics', 'political economics': 'political-economics', 'geoeconomics': 'geoeconomics', 'geo economics': 'geoeconomics', 'business & investments': 'business-investments', 'business and investments': 'business-investments', 'deals': 'deals', 'companies': 'companies', 'case studies': 'case-studies', 'case study': 'case-studies', 'leaders': 'leaders', 'industries': 'industries', 'industry': 'industries' };
const PARENT = { 'political-economics': 'economics', 'geoeconomics': 'economics', 'deals': 'business-investments', 'companies': 'business-investments' };
const FALLBACK_IMG = ['img/market.jpg', 'img/retail-aisle.jpg', 'img/servers.jpg', 'img/johannesburg.jpg', 'img/lagos.jpg'];
const fmtDate = (t) => new Date(t * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/(\d+) (\w+) (\d+)/, '$2 $1, $3');
function fromBeehiiv(p, n) {
  const b = BUNDLED.find((x) => x.slug === p.slug);
  const tags = [];
  (p.tags || []).forEach((t) => { const id = TAGMAP[String(t).toLowerCase().trim()]; if (id && !tags.includes(id)) { tags.push(id); if (PARENT[id] && !tags.includes(PARENT[id])) tags.push(PARENT[id]); } });
  if (!tags.length && b) b.tags.forEach((t) => tags.push(t));
  const sub = tags.find((t) => PARENT[t]);
  const top = tags.find((t) => !PARENT[t]);
  const kicker = b && tags.join() === b.tags.join() ? b.kicker : tags.includes('case-studies') ? 'Case Study' : sub ? nameOf(PARENT[sub]) + ' · ' + nameOf(sub) : top ? nameOf(top) : 'The Bourse';
  return { title: p.title, short: b ? b.short : p.title.split(':')[0], sub: p.subtitle || (b && b.sub) || '', dek: (b && b.dek) || p.subtitle || '', kicker, tags, slug: p.slug, u: b && b.u,
    date: fmtDate(p.date), min: p.minutes ? p.minutes + ' min' : '', by: (p.authors || []).join(', ') || 'The Bourse',
    img: p.thumbnail || (b && b.img) || FALLBACK_IMG[n % FALLBACK_IMG.length], alt: (b && b.alt) || p.title, href: '#p-' + p.slug, ext: false, web: p.web_url, featured: (p.tags || []).some((t) => /^featured$/i.test(t)) };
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
    ISSUES = LOCAL.concat(list.filter((i) => !LOCAL.some((l) => l.slug === i.slug)));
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
  $('pFig').innerHTML = known ? `<img ${pic(known, '(max-width:1200px) 100vw, 1160px')} alt="${esc(known.alt)}" style="aspect-ratio:21/9">` : '';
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
    if (p.thumbnail && !(known && known.u)) $('pFig').innerHTML = `<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" style="aspect-ratio:21/9">`;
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
