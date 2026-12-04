# The Bourse — website (front end) on Beehiiv (back end)

Beehiiv stays the place you write, tag and send issues and where subscribers live.
This website reads published posts from Beehiiv and adds new readers to your Beehiiv list.
Your Beehiiv API key is used only by the three small server functions in `api/` — it never reaches the browser.

```
index.html          the website
img/                logo and photography
api/posts.js        GET  /api/posts            all published web posts, newest first (cached 5 min)
api/post.js         GET  /api/post?slug=...    one post with its web content
api/subscribe.js    POST /api/subscribe        {email} → new Beehiiv subscriber, instantly, no redirect (welcome email on)
api/raise.js        POST /api/raise            Raise introduction requests → your inbox/CRM via a webhook
api/_beehiiv.js     shared helpers (auth, retries, HTML clean-up)
```

## 1. Get two values from Beehiiv
1. In Beehiiv, open **Settings → API** and create an API key. Copy it immediately; it is shown once.
2. Copy your **Publication ID** (starts with `pub_`).
3. For Raise: create a webhook that delivers to your inbox or CRM (e.g. a Zapier/Make "Catch Hook" → Gmail/HubSpot, or a Slack incoming webhook) and copy its URL.
API access depends on your Beehiiv plan — if you don't see an API section, check your plan in Beehiiv.

## 2. Deploy (Vercel, free tier is enough)
1. Put this folder in a GitHub repository (or drag it into Vercel with the CLI: `npx vercel`).
2. In Vercel: **New Project → Import** the repository. No build settings needed.
3. **Settings → Environment Variables**: add `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID` and `RAISE_WEBHOOK_URL` (and optionally `SITE_URL`). Redeploy.
4. **Settings → Domains**: add your domain (e.g. thebourse.co.ke) and follow the DNS steps.

`index.html` contains `<meta name="bourse-api" content="/api">`. That line switches the site to live Beehiiv data.
Remove its content (`content=""`) and the site shows the built-in issues instead (that is how the preview runs).

## 3. How publishing works from now on
Write and send in Beehiiv as usual, published to **web** (or web + email). Then add **content tags** in Beehiiv;
the website files the post by tag (case-insensitive):

| Beehiiv tag | Appears under |
|---|---|
| Finance | Finance |
| Economics | Economics |
| Political Economics | Economics → Political Economics |
| GeoEconomics | Economics → GeoEconomics |
| Business & Investments | Business & Investments |
| Deals | Business & Investments → Deals |
| Companies | Business & Investments → Companies |
| Industries | Industries |
| Case Studies | Case Studies |
| Leaders | Leaders |
| Featured | Leads the homepage |

- The post's **thumbnail** in Beehiiv becomes its image on the site. Set one on every post; posts without one get a house photograph.
- Title, subtitle, authors and display date come straight from Beehiiv.
- Each post gets its own page on the site (`/#p-your-post-slug`) with its full web content and a link to the Beehiiv version.
- New posts appear within about five minutes (the cache window in `api/posts.js`).
- Email-only sends and posts hidden from the feed are not shown.

## 4. Before launch
- Tag the five existing posts in Beehiiv (suggested: Coca-Cola → Case Studies + Companies; AI → Industries; Retail → Industries; Middle Class → Economics; Kenya Airways → Case Studies + Finance).
- Give each existing post a high-resolution thumbnail in Beehiiv (the current ones are 1292 px wide or smaller).
- Reading List titles are proposals awaiting editorial approval; Jean Finbar's biography and portrait are placeholders.
