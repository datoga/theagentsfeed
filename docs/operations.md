# Operations

Internal notes. Not marketing, not user-facing.

## Domain

- Live domain: `theagentsfeed.com`, bought 2027-01-01 in GoDaddy, order 4253742643, total 13.52 EUR, 1 year, renewal 1 January 2028 at 21.99 EUR/year. Privacy included free.
- Configure it as the custom domain in the Vercel project `theagentsfeed`. Do not use the `.vercel.app` URL as canonical.
- Email: `info@theagentsfeed.com` forwards to `datoga@gmail.com`. Forward only, not a mailbox. Set MX records to the forwarding provider (GoDaddy forwarding, or Cloudflare Email Routing if DNS ends up on Cloudflare). The website on Vercel and the forwarded email coexist and do not interfere. Do not buy Microsoft 365 or any paid mailbox.
- `agents.index` was the old brand name, not a registrable domain. The `.index` TLD does not exist in the DNS root zone: IANA has no page for `.index`, and `agents.index` does not resolve in DNS. There is no owner and no registrar for it. Verified 2027-01-01 (GoDaddy and IANA). Never use `https://agents.index` as the site URL in config, links or content.

## Modules used and discarded (verified 2027-01-01 with `npm view`)

Installed:

| Module | Version | Why |
| --- | --- | --- |
| `astro` | 7.5.8 (latest, published 2026-12-31) | Framework, Content Collections |
| `@astrojs/rss` | 4.0.20 | RSS feed, endpoint `src/pages/rss.xml.ts` with `getCollection` |
| `@astrojs/sitemap` | 3.7.8 (latest) | Sitemap, requires `site` in config; generates `sitemap-index.xml` |
| `resend` | 6.51.3 | Email SDK only, see `docs/email.md`. Not wired to send automatically in v1. |

Discarded, not installed:

| Module | Version checked | Why not |
| --- | --- | --- |
| `@4hse/astro-llms-txt` | 1.0.5 | Peer `astro ^5.1.6 \|\| ^6.0.0` only; fails with Astro 7 (ERESOLVE). |
| `astro-llms-txt` | 1.0.1 (Astro ^7, compatible) | Generates llms.txt from HTML pages, not from our item format. Own endpoint `src/pages/llms.txt.ts` instead. |
| `astro-llms-md` | 3.0.4 (Astro ^4-^7, compatible) | Same reason: wrong source format for a token-optimised digest. |
| `astro-seo-plugin` | 1.3.7 | Peer `astro ^4 \|\| ^5` only; incompatible with Astro 7. |
| `astro-seo` | 1.2.0 (2026-08-28) | No `peerDependencies` in npm metadata, so Astro 7 compatibility cannot be confirmed from the registry alone. Own head component in `src/layouts/Layout.astro` (canonical, Open Graph, Twitter) already covers what is needed. |
| `@astrojs/vercel`, `astro-resend-router` | vercel adapter 12.0.3 (Astro ^7), resend-router 2.1.3 (Astro ^6\|\|^7) | Email is optional in v1. Sending needs a server route, a separate Worker, or a post-build script; none is installed so the static site is not blocked. |

`robots.txt` needs no integration: static file in `public/robots.txt`, pointing at `sitemap-index.xml`.

## Email tiers

- Free (v1): daily email digest at 07:00 CET, free. RSS and web are always free.
- Paid / Pro (future, not implemented): hourly sending, plus immediate alerts per news item for `block` and `security` high. In Resend, two segments `free-daily` and `paid-hourly`. In v1 only `free-daily` exists.
- No Stripe, no paywall in v1.
- Sponsorship is the other revenue route, with The Agents Feed itself as the first sponsor.
- Future, if there is high demand: configurable delivery time per subscriber, default 07:00 CET. And an hourly auction of the sponsor slot, if there is demand.

## Cost and limits (Vercel Hobby)

- One upload = one deployment. At one per hour that is 24 deployments/day, inside the Hobby limit of 100 deployments/day (100/hour, 1 concurrent build, 45 min max per build). Batching uploads lowers it further.
- Build latency is 1-2 minutes, acceptable for an hourly digest.
- Do NOT add an hourly cron: in Hobby a cron runs at most once a day, and an hourly cron makes the deploy fail (it needs Pro).
- The Neon PostgreSQL database from the legacy agents-index project is NOT deleted, but it is NOT used for items in v1. See `docs/db-alternative.md`.
- Commercial sponsorship: Hobby is for personal, non-commercial use. If the digest takes commercial sponsors, the project will probably need Vercel Pro (20 $/month). Do not change plan now.
- Note 2027-01-01: creating the Vercel project hit `api-deployments-free-per-day`, more than 100 deployments, retry in 24 hours. The project exists, linked, with no deployments yet.

## Why Astro instead of Next.js

- Content-first: Content Collections give a typed schema validated at build time, with no runtime database and no server functions.
- Zero JavaScript by default: pages ship no client JS, which is exactly what a robot-first, token-optimised site wants.
- Static by default: every push builds plain static files in `dist/`, which Vercel serves directly. No ISR, no revalidation endpoint.
- Same knowledge as datoga.es: David already runs Astro 7.4.14 there.
- Next.js was overkill here: a Node server, route handlers and ISR for a site whose content only changes on git push.

## PR checks and metadata
- Workflow `.github/workflows/pr-check.yml`, on PR to main: only new files in `src/content/items/*.json`, no edits to existing items, no other files. Editing a news item is only allowed by the maintainer, David. JSON schema, category, impact, confidence, source https://, and a spam dictionary, porn, xxx, casino, viagra, crypto giveaway, free money, onlyfans, escort, betting bonus, affiliate, discount code, sponsored, buy now, limited offer, reject the PR outright.
- Workflow `.github/workflows/add-metadata.yml`, on push to main: generates `src/content/meta/<slug>.json` for items that have none, with author from git log, author_url to GitHub, pr_url from the merge commit (#123), created_at from the first commit, published_at as the merge date. Published date can differ from the item date.
- Attribution is rendered on the human page, next to the date: by <author>, link to GitHub, target _blank, and PR link, target _blank. Existing 16 items are by datoga, no PR.
