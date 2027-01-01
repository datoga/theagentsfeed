// Cloudflare Worker: subscribe to The Agents Feed daily digest.
// POST /subscribe { email, privacy: true }
// Validates the email and that the privacy box was accepted, then adds
// the contact to Resend Audiences. No email is ever stored in the repo.
// Secrets, set in the Worker: RESEND_API_KEY, RESEND_AUDIENCE_ID.
export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    const data = await request.json().catch(() => ({}));
    const email = String(data.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false, error: "invalid email" }, { status: 400 });
    if (data.privacy !== true) return Response.json({ ok: false, error: "privacy policy must be accepted" }, { status: 400 });
    const res = await fetch(`https://api.resend.com/audiences/${env.RESEND_AUDIENCE_ID}/contacts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, unsubscribed: false }),
    });
    if (!res.ok) return Response.json({ ok: false, error: "could not subscribe" }, { status: 502 });
    return Response.json({ ok: true });
  },
};
