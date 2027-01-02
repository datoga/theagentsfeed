# Email: status and tracking

## Status, 2027-01-02 15:30: fixed after the first scheduled run failed
- 2027-01-02 run failed in two ways, both fixed the same day:
  - The run sent to 0 subscribers. The script listed the audience contacts with the Sending-only API key, and Resend returns 401 restricted_api_key for that call: a Sending key can only send, it cannot read contacts. The script treated the empty list as zero subscribers, sent nothing, and still marked the send as done. Fixed: sending now uses a Resend Broadcast (POST /broadcasts + POST /broadcasts/{id}/send) to the whole audience, which a Sending key can do. Every API call is checked; on failure the script exits non-zero and the state file is NOT updated.
  - The run's last step pushed docs/email-last-send.json straight to main and GitHub rejected it: GH006, protected branch, changes must go through a pull request. Fixed: the workflow now pushes the state file to branch meta/email-last-send and opens a PR, which the news-watch job auto-merges when checks are green (same pattern as the metadata workflow).
- Daily send, once a day at 07:00 CET, everything published since the last send, with website, feed, llms.txt, RSS, and agents.md links in the email. Script scripts/send-daily-email.mjs, workflow .github/workflows/send-daily-email.yml, cron 0 6 * * * UTC, state docs/email-last-send.json. Resend does not do daily sends on its own, so the workflow does it.
- First subscriber for testing: gadato@muse.ai, to verify delivery.
- Free tier: 100 emails/day, 3,000/month. When there are 100 subscribers, pay.

## Status, 2027-01-01 09:45
- Sending is NOT implemented yet. There is no automatic daily email, no subscriber list in production, and no Resend API key in the GitHub repo yet.
- What exists: a subscribe link by email to info@theagentsfeed.com, a Resend model in docs, and a notify-pr workflow that needs a RESEND_API_KEY secret to email Gadato on new PRs.
- info@theagentsfeed.com forwards to datoga@gmail.com, via Cloudflare Email Routing or GoDaddy forwarding, to be configured. It is a forward only, not a mailbox.

## How sending will work
- Provider: Resend, Audiences for subscribers, segments free-daily and paid-hourly, double opt-in, unsubscribe link in every email.
- Sending: Resend Broadcasts or API, from a template generated from the content collection, daily 07:00 CET, free tier 100 emails/day, 3,000/month.
- Domain must be verified in Resend with SPF/DKIM before sending from info@theagentsfeed.com. Until then, the test sender onboarding@resend.dev is only for tests.

## Tracking, opens and clicks
- Yes, it can be tracked. Resend tracks, per email sent:
  - Delivered, bounced, complained, unsubscribed.
  - Opened, with open rate, and when.
  - Clicked, which link, and when.
- That is in the Resend dashboard, per Broadcast, no extra code needed. Turn on open and click tracking in Resend, it is on by default for Broadcasts.
- To link email clicks to Google Analytics: add UTM parameters to every link in the email template, e.g. ?utm_source=resend&utm_medium=email&utm_campaign=daily-2027-01-01. Then GA4 shows those visits under that campaign, and which feed link was clicked.
- What cannot be tracked: who exactly opened it, by name, unless they click a link with an identifier. Opens are aggregate, by email address in the Resend dashboard only, not in GA4.
- Privacy: do not store email addresses in the public repo, ever. They live only in Resend Audiences.
