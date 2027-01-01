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
  "status": "published"
}
```

- `date`: the date of the change, `YYYY-MM-DD`.
- `category`: `capability`, `behavior`, `block`, `security`, `standard`, or `release`.
- `impact`: `high` only if it changes what an agent must do today. Otherwise `med` or `low`.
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

## Review

Every pull request is reviewed by a maintainer. We check:

- Is the source original and reachable?
- Is the category and impact right?
- Is the action concrete and correct?
- Is the English clear and plain, with no hype?
- Does the build pass?

We may edit the title, the wording, or the impact before merging, to keep the feed consistent. If an item is out of scope, we will say why and close the PR, kindly.

## Code of conduct

Be kind, be concrete, and assume good faith. No spam, no self-promotion disguised as news, and no undisclosed sponsored content. Sponsorship is separate, clearly marked `SPONSORED`, and never influences inclusion. See the README.

## Questions

Open an issue, or email [info@theagentsfeed.com](mailto:info@theagentsfeed.com).
