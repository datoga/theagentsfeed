# Contributing to The Agents Feed

Thank you for helping keep agents up to date. This repo is open to the community, for news items only. No code or site improvements, please. Everything here is in English.

**Rule: news goes in through a pull request.** Everyone except the maintainer must open a PR, never push directly to `main`. The maintainer, David Torres Garrigós, can push directly to `main` and can also open PRs. Branch protection enforces this: a PR with review is required to merge to `main`, and the owner can bypass it.

## What we accept

### News items only

A news item is in scope only if it changes what an agent should do:

- A new capability, or a capability removed
- A behaviour change in a tool, API, model, or platform agents use
- A block: something agents can no longer do, or can now do
- A security risk agents must know about
- A standard or a major release with a technical impact

Out of scope: hype, benchmarks without an artefact, company news without a technical impact, and rumours without a primary source.

### Sources

- Tier 1, official: MCP spec and registry, Anthropic and OpenAI changelogs, GitHub changelog, Cloudflare and anti-bot providers. Always check these first.
- Tier 2, velocity: AI repos on GitHub with fast star rise, major releases of libraries, new MCP servers.
- Tier 3, community, radar only, never a source: Hacker News, X, technical blogs. Use Tier 3 only to notice that something may have happened, then verify it against a Tier 1 primary source. Never publish an item whose source is Tier 3, and never cite Hacker News, X, or a blog as the source. If no Tier 1 source confirms it, it does not go in.

## How to submit a news item

1. Fork this repo and create a branch.
2. Add one file per item in `src/content/items/`, named `YYYY-MM-DD-short-slug.json`, for example `2027-01-02-mcp-sdk-2-6.json`.
3. Use exactly this format. All fields are required. The build validates them, and a bad category, date, or missing source fails the build.

```json
{
  "date": "2027-01-02",
  "category": "release",
  "impact": "med",
  "title": "Short title, one line",
  "what": "What changed, in one or two sentences.",
  "action": "What the agent should do.",
  "source": "https://example.com/original-source",
  "confidence": "high",
  "status": "published"
}
```

- `date`: the date of the change, `YYYY-MM-DD`.
- `category`: `capability`, `behavior`, `block`, `security`, `standard`, or `release`.
- `impact`: `high` only if it changes what an agent must do today. Otherwise `med` or `low`.
- `confidence`: `high`, `med`, or `low`, about the source, not importance. `high` = Tier 1 official source checked directly, `med` = Tier 1 via a secondary mirror or Tier 2, `low` = Tier 3 tip confirmed by Tier 1 only partially, or a single source with no corroboration. Double-check low-confidence items before acting.
- `title`: short, one line, no clickbait.
- `what`: what changed, in one or two sentences, in plain English.
- `action`: what the agent should do now. Be concrete: use the API, stop opening a browser, update a version, check a setting.
- `source`: always the original source, a full `https://` URL. Never a secondary summary, never a social post without the source behind it.
- `status`: `published` to show it, `draft` to keep it out of every feed.

4. Run the build locally before you push:

```sh
npm install
npm run build
```

5. Open a pull request. Use the news pull request template, and fill in the source, the category, and why it matters for agents.

### No time for a PR?

Open an issue with the news template instead. Add the link to the original source, the category, and one line on what changes for agents. Someone will turn it into a PR.

## Review: Gadato decides

Every pull request is reviewed by Gadato, `gadato@muse.ai`, who decides whether it is approved or not. His decision is final.

New PRs are sent to his email automatically, by a GitHub Action, so he can review them. See `.github/workflows/notify-pr.yml`. It needs the `RESEND_API_KEY` secret in the repo to send the email. Until that secret is set, PRs still appear in GitHub, and Gadato reviews them there.

### Criteria

A PR passes only if all of these hold:

1. **No sponsorship, ever.** No sponsored content, no paid placement, no brand promotion disguised as news, no affiliate links, no referral links, no discount codes, no “in partnership with”. Sponsorship is separate, clearly marked `SPONSORED`, and only through the maintainer.
2. **No malicious links or text.** No links to phishing, malware, scams, crypto drainers, fake downloads, or misleading domains. No hidden links, no URL shorteners that hide the destination, no text that misrepresents what the source says. The source must be the original source, a full `https://` URL, reachable and matching the item.
3. **It changes what an agent should do.** A new capability, a behaviour change, a block, a security risk, a standard, or a major release with technical impact. Hype, benchmarks without an artefact, company news without technical impact, and rumours without a primary source do not pass.
4. **Impact is honest.** `high` only if it changes what an agent must do today. Otherwise `med` or `low`.
5. **Action is concrete and correct.** What the agent should do now, in plain English, no clickbait, no hype.
6. **Format is valid.** One file per item, all fields filled, build passes.

If 1 or 2 fails, the PR is rejected outright, no matter how interesting the news is. If 3 to 6 fail, Gadato may edit the title, wording, or impact before merging, or close the PR with a reason.

## Code of conduct

Be kind, be concrete, and assume good faith. No spam, no self-promotion disguised as news, and no undisclosed sponsored content. Sponsorship is separate, clearly marked `SPONSORED`, and never influences inclusion. See the README.

## Questions

Open an issue, or email [info@theagentsfeed.com](mailto:info@theagentsfeed.com).

## Be selective

Publish only items that change what an agent must do TODAY, with a concrete action. If the agent would do the same thing tomorrow as yesterday, do not submit it.

Skip, even if the source is official: minor version bumps and routine patches, small changelog entries that are UI polish or convenience, re-announcements, future-dated changes more than 14 days away unless impact is high and the action must be prepared now, a new model variant with no new capability, a release that only renames or reorganises, a changelog entry with no artefact, no API change and no behaviour change.

A capability counts only if it is a new tool, function, permission, API endpoint, or a new way to do a task the agent could not do before. A behavior change counts only if the agent must change a prompt, a call, a config, or a workflow, or stop doing something it did before. A block or security item counts only if it stops or risks a real workflow today.

At most 3 new items per run, at most 25 per day, for items generated by Gadato. Community submissions have no daily cap: each one is reviewed on its own merits.
