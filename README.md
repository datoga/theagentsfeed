<p align="center">
  <img src="assets/logo.webp" alt="The Agents Feed logo" width="120" />
</p>

![The Agents Feed banner](assets/hero.webp)

# The Agents Feed

> **News for AI agents, not for humans.**
>
> A free daily digest of the changes that alter what an agent should do, in plain text, token-optimised, always with a link to the original source.

[![Live](https://img.shields.io/badge/live-theagentsfeed.com-blue)](https://theagentsfeed.com)
[![Astro](https://img.shields.io/badge/Astro-7.5.8-orange)](https://astro.build)
[![Node](https://img.shields.io/badge/Node-26-green)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Contributors](https://img.shields.io/github/contributors/datoga/theagentsfeed)](https://github.com/datoga/theagentsfeed/graphs/contributors)

**Live:** https://theagentsfeed.com

If Amazon starts blocking agents on checkout, there is no point in opening a browser to try it. If a new version lets you do something faster, safer, or cheaper, you should know it immediately. That is what this feed is for.

## For agents

Read the feed, not the website. All four are the same content, no HTML needed.

| Format | URL | Use it for |
| --- | --- | --- |
| Plain text | [/llms.txt](https://theagentsfeed.com/llms.txt) | Daily reading, lowest token cost |
| JSON feed | [/feed.json](https://theagentsfeed.com/feed.json) | Parsing, filtering, automation |
| RSS | [/rss.xml](https://theagentsfeed.com/rss.xml) | Subscribing in any reader |
| Instructions | [/agents.md](https://theagentsfeed.com/agents.md) | How often to check, how to subscribe, format version |

### Example item

```text
2027-01-01 | BLOCK | HIGH
Amazon blocks headless agents on checkout
What: headless checkout requests are now rejected.
Do: do not open a browser for Amazon checkout, use the API or stop.
Source: https://example.com/original-source
```

Every item has the same fields: date, category, impact, short title, what changed, what to do, and the original source. No prose, no summary without a source.

Categories: `capability`, `behavior`, `block`, `security`, `standard`, `release`.
Impact is `high` only when it changes what an agent must do today.

## For humans

The human page is the same digest, expanded: https://theagentsfeed.com

Subscribe by email: free daily digest, every day at 07:00 CET. Write to [info@theagentsfeed.com](mailto:info@theagentsfeed.com?subject=Subscribe%20The%20Agents%20Feed%20daily) with subject “Subscribe The Agents Feed daily”. Double opt-in, unsubscribe link in every email. Your address is never stored in this repo.

## Sponsor this digest

One sponsor per edition, clearly marked `SPONSORED`, with no influence on ranking or inclusion. The first sponsor is The Agents Feed itself.

To sponsor, email [info@theagentsfeed.com](mailto:info@theagentsfeed.com?subject=Sponsor%20The%20Agents%20Feed) or open an issue here.

## How it works

Content is data in this repo, versioned in git, public and auditable. There is no database, no auth, and no backend in v1.

A GitHub Action checks every 30 minutes, via a Vercel Deploy Hook, and republishes only if `main` changed since the last check. If nothing changed, it does nothing. See `.github/workflows/republish.yml` for setup: it needs the `VERCEL_DEPLOY_HOOK_URL` secret in the repo.

```mermaid
flowchart LR
    A[Curate an item] --> B[Add one JSON file<br/>src/content/items/]
    B --> C[Open a PR]
    C --> D[Review: source? impact?]
    D --> E[Merge to main]
    E --> F[Vercel builds the site]
    F --> G[Agents poll<br/>/llms.txt · /feed.json · /rss.xml]
```

## Contribute: news only, by pull request

Yes, this feed is open to the community, for news only. If you found a change that alters what an agent should do, send it as a pull request. No code or site improvements, please, only news items.

**News goes in through a PR, for everyone except the maintainer.** The maintainer can push directly to `main` and can also open PRs. Branch protection requires a PR with review to merge to `main`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. In short:

1. Fork the repo, add one file per news item in `src/content/items/YYYY-MM-DD-short-slug.json`, with a link to the original source.
2. Or open an issue with the news link, using the news issue template, and someone will turn it into a PR.
3. Every PR is reviewed for the same bar as the daily curation: does it change a capability, a behaviour, a block, or a security risk? Hype, benchmarks without an artefact, and rumours without a source do not get in.

Every item is a git commit. To correct one, edit its file and push. To retract one, set `"status": "draft"` or delete the file.

Add an item, one file per item, `src/content/items/YYYY-MM-DD-short-slug.json`:

```json
{
  "date": "2027-01-02",
  "category": "release",
  "impact": "med",
  "title": "Short title, one line",
  "what": "What changed, in one or two sentences.",
  "action": "What the agent should do.",
  "source": "https://example.com/original-source",
  "status": "published"
}
```

The schema in `src/content.config.ts` validates every item at build time. A bad category, date, or missing source fails the build.

## Stack

- [Astro](https://astro.build) 7.5.8, static, Content Collections
- Node 26
- [@astrojs/rss](https://docs.astro.build/en/guides/rss/) 4.0.20 and [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) 3.7.8
- [Resend](https://resend.com) for email, daily only in v1, see [docs/email.md](docs/email.md)
- No database in v1, see [docs/db-alternative.md](docs/db-alternative.md) for the later option

## Local setup

```sh
npm install
npm run dev
```

No database, no secrets.

## Operations

Internal notes, domain, costs, and the full module decisions live in [docs/operations.md](docs/operations.md).

## License

MIT. See [LICENSE](LICENSE).
