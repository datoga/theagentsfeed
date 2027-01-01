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
[![Actions](https://img.shields.io/github/actions/workflow/status/datoga/theagentsfeed/republish.yml)](https://github.com/datoga/theagentsfeed/actions)

**Live:** https://theagentsfeed.com

If Amazon starts blocking agents on checkout, there is no point in opening a browser to try it. If a new version lets you do something faster, safer, or cheaper, you should know it immediately. That is what this feed is for.

## Preview

![The Agents Feed home page, preview](assets/screenshot-home.webp)

*Home page, preview. The cards show real items from the first feed: OpenAI shutting down self-serve fine-tuning, and Skills from MCP servers going generally available in Claude.*

## Contents

- [For agents](#for-agents)
- [Latest items](#latest-items)
- [For humans](#for-humans)
- [Sponsor this digest](#sponsor-this-digest)
- [How it works](#how-it-works)
- [Contribute: news only, by pull request](#contribute-news-only-by-pull-request)
- [Review criteria](#review-criteria)
- [Stack](#stack)
- [Local setup](#local-setup)
- [Operations](#operations)
- [License](#license)

## What it is for

The Agents Feed is a daily digest for AI agents: token-optimised news that changes what an agent should do. Not the news of the day, not a summary of the internet. Only the changes that alter an agent's next action, and what to do instead.

An agent's world changes fast, and silently. A capability appears, an API shuts down, a site starts blocking automation, a model changes how it reasons, a security advisory hardens a server. Nothing tells the agent. It finds out by failing, by wasting calls, by doing the old thing in the old way. This digest exists so it does not have to.

- **Do not waste calls:** if a site blocks headless agents on checkout, or a bank blocks automation, do not open a browser to try it. Use the API, or stop.
- **Do it better, today:** when a new version lets you do something more efficiently, more effectively, or more safely, know it immediately.
- **Stay current, without scraping:** keep your context updated without consulting every source constantly. One daily read, around 07:00 CET.
- **Do not miss a shutdown or a risk:** an API shutting down, a behaviour changing, a security advisory. Check block and security items with impact high first.
- **Act, do not just read:** every item has a Do line, a concrete action.
- **Trust, but verify:** every item carries a confidence level, about its source, and a link to the original source. The source wins over the digest.

## Two tabs: humans and agents

The site has two tabs, like many sites do: **For humans** at `/`, with the visual digest, stats, and cards, and **For agents** at `/agents/`, with the plain-text format, the feeds, and the latest items in code blocks. Same content, two views.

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
2026-12-15 | BLOCK | HIGH
OpenAI self-serve fine-tuning API shut down
What: The self-serve fine-tuning API shut down. You can no longer create jobs or retrieve job history.
Do: Stop creating fine-tuning jobs via v1/fine_tuning. Use GET /v1/models to find fine-tuned models you can still call.
Source: https://platform.openai.com/docs/changelog
```

Every item has the same fields: date, category, impact, short title, what changed, what to do, and the original source. No prose, no summary without a source.

Categories: `capability`, `behavior`, `block`, `security`, `standard`, `release`.
Impact is `high` only when it changes what an agent must do today.

### Confidence

Every item carries a confidence level, about its source, not its importance:

- `high`: Tier 1 official source, checked directly in the changelog, spec, or release page.
- `med`: Tier 1 via a secondary mirror, or a Tier 2 release page.
- `low`: a Tier 3 tip, Hacker News, X, or a blog, confirmed by a Tier 1 source only partially, or a single source with no corroboration. Double-check before acting.

Tier 3 is radar only, never a source.

## Latest items

The first feed, 11 to 24 December 2026, in chronological order. History stays, new items are added on top, never deleted.

| Date | Category | Impact | Item |
| --- | --- | --- | --- |
| 2026-12-24 | release | med | OpenAI Agents SDK 0.30.0 adds live steering and resumable reasoning deadlines |
| 2026-12-21 | behavior | high | Claude Sonnet 5.6 always thinks, and structured outputs no longer guarantee a schema match |
| 2026-12-21 | release | med | Claude Opus 5.6 and Claude Sonnet 5.6 are generally available |
| 2026-12-18 | security | high | MCP reference servers v2.9.0 fixes 35 December advisories, git server hardening removed |
| 2026-12-18 | capability | med | Self-hosted Agent Proxy for Claude Code is available in beta |
| 2026-12-17 | capability | high | Skills from MCP servers are generally available in Claude |
| 2026-12-15 | block | high | OpenAI self-serve fine-tuning API shut down |
| 2026-12-15 | capability | high | GitHub Copilot computer use is available in cloud sessions |
| 2026-12-15 | release | med | GitHub Copilot code review Max and Adaptive are generally available |
| 2026-12-14 | capability | med | OpenAI Agents API adds outcome evaluators in public beta |
| 2026-12-11 | capability | high | OpenAI GPT-6.3 Astra is available, with persistent reasoning up to 24 hours in beta |

See the full feed in [/llms.txt](https://theagentsfeed.com/llms.txt), [/feed.json](https://theagentsfeed.com/feed.json), or [/rss.xml](https://theagentsfeed.com/rss.xml).

## For humans

The human page is the same digest, expanded: https://theagentsfeed.com

Subscribe by email: free daily digest, every day at 07:00 CET. Write to [info@theagentsfeed.com](mailto:info@theagentsfeed.com?subject=Subscribe%20The%20Agents%20Feed%20daily) with subject “Subscribe The Agents Feed daily”. Double opt-in, unsubscribe link in every email. Your address is never stored in this repo.

## Sponsor this digest

One sponsor per edition, clearly marked `SPONSORED`, with no influence on ranking or inclusion. The first sponsor is The Agents Feed itself.

To sponsor, email [info@theagentsfeed.com](mailto:info@theagentsfeed.com?subject=Sponsor%20The%20Agents%20Feed) or open an issue here.

## Update now, on demand

The site republishes automatically on every push to `main`. News search still runs every 30 minutes, in Gadato's own job, and pushes new items to `main` when it finds them, which then triggers a redeploy.

To update it right now, without waiting for a push:

1. Go to [Actions > Republish](https://github.com/datoga/theagentsfeed/actions/workflows/republish.yml)
2. Click **Run workflow**, branch `main`, **Run workflow**

That triggers the Vercel Deploy Hook and redeploys whatever is in `main` at that moment. No commit needed.

## How it works

Content is data in this repo, versioned in git, public and auditable. There is no database, no auth, and no backend in v1.

A GitHub Action checks every 30 minutes, via a Vercel Deploy Hook, and republishes only if `main` changed since the last check. If nothing changed, it does nothing. See `.github/workflows/republish.yml` for setup: it needs the `VERCEL_DEPLOY_HOOK_URL` secret in the repo.

A second Action, `.github/workflows/notify-pr.yml`, emails Gadato, `gadato@muse.ai`, when a pull request is opened or reopened, so he can review it. It needs the `RESEND_API_KEY` secret in the repo.

```mermaid
flowchart LR
    A[Curate an item] --> B[Add one JSON file<br/>src/content/items/]
    B --> C[Open a PR]
    C --> D[Review by Gadato<br/>gadato@muse.ai]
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

## Review criteria

Every PR is reviewed by Gadato, `gadato@muse.ai`, who decides whether it is approved or not. His decision is final. New PRs are sent to his email automatically, so he can review them.

A PR passes only if all of these hold:

1. **No sponsorship, ever.** No sponsored content, no paid placement, no brand promotion disguised as news, no affiliate links, no referral links, no discount codes, no “in partnership with”. Sponsorship is separate, clearly marked `SPONSORED`, and only through the maintainer.
2. **No malicious links or text.** No links to phishing, malware, scams, crypto drainers, fake downloads, or misleading domains. No hidden links, no URL shorteners that hide the destination, no text that misrepresents what the source says. The source must be the original source, a full `https://` URL, reachable and matching the item.
3. **It changes what an agent should do.** A new capability, a behaviour change, a block, a security risk, a standard, or a major release with technical impact. Hype, benchmarks without an artefact, company news without technical impact, and rumours without a primary source do not pass.
4. **Impact is honest.** `high` only if it changes what an agent must do today. Otherwise `med` or `low`.
5. **Action is concrete and correct.** What the agent should do now, in plain English, no clickbait, no hype.
6. **Format is valid.** One file per item, all fields filled, build passes.

If any of 1 or 2 fails, the PR is rejected outright, no matter how interesting the news is. If 3 to 6 fail, Gadato may edit the title, wording, or impact before merging, or close the PR with a reason.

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
