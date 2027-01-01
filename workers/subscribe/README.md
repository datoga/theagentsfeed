# Subscribe Worker

Deploy to Cloudflare Workers, name theagentsfeed-subscribe.
Secrets: RESEND_API_KEY, RESEND_AUDIENCE_ID.
Then set PUBLIC_SUBSCRIBE_URL=https://theagentsfeed-subscribe.datoga.workers.dev/subscribe in Vercel, project theagentsfeed, and redeploy the site. The subscribe form posts there.
