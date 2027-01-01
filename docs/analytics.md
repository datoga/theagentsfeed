# Analytics: Google Analytics 4

## What is tracked
- Web visits to theagentsfeed.com, via Google Analytics 4 (GA4), free.
- No registration, no login, no cookies banner needed for the basic pageview, because the site has no account system. GA4 uses its own cookies, see the privacy note in the README.
- Email is tracked separately, see docs/email.md: Resend tracks opens and clicks per email, with UTM parameters that link email clicks back to GA4.

## Setup, one time
1. Create a GA4 property in Google Analytics, for theagentsfeed.com. Data stream: Web, URL https://theagentsfeed.com, enhanced measurement on.
2. Copy the Measurement ID, it looks like G-XXXXXXXXXX.
3. Set it as a public environment variable in Vercel, project theagentsfeed, variable PUBLIC_GA_ID, value G-XXXXXXXXXX, for Production.
4. Redeploy. The site loads gtag.js only when PUBLIC_GA_ID is set. Without it, no tracking code runs at all.
5. Verify in GA4, Reports, Realtime, that a visit to https://theagentsfeed.com appears.

## What to watch
- Users, sessions, and pageviews per day, and which feeds are read: /, /agents/, /llms.txt, /feed.json, /rss.xml, /agents.md.
- Traffic source: Google, ChatGPT, direct, GitHub, social. That shows whether the SEO and robot work is working.
- Do not use GA4 to identify individual agents or users. It is aggregate only.

## SEO and robots, related
- robots.txt allows all robots, explicitly GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-Web, anthropic-ai, Googlebot, Google-Extended, PerplexityBot, and Bingbot. Robots are welcome.
- Sitemap at /sitemap-index.xml, linked from robots.txt.
- Meta tags in the Layout: title, description, canonical, Open Graph, Twitter large card, JSON-LD WebSite with author David Torres Garrigos, datoga.es, and robots meta index, follow.
- llms.txt is linked from the human page, the agents page, and /agents.md, so AI crawlers find it.
