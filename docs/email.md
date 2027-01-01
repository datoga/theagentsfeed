# Email: status and tracking

## Status, 2027-01-01 09:56
- Daily send, once a day at 07:00 CET, everything published that day, all items, with website, feed, llms.txt, RSS, and agents.md links in the email. Script scripts/send-daily-email.mjs, workflow .github/workflows/send-daily-email.yml, cron 0 6 * * * UTC, state docs/email-last-send.json. Resend does not do daily sends on its own, so the workflow does it.
- First subscriber for testing: gadato@muse.ai, to verify delivery. Add it to the Resend Audience once the Audience exists.
- Free tier: 100 emails/day, 3,000/month. When there are 100 subscribers, pay, for now 0.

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
