// Daily email, 07:00 CET, via GitHub Action.
// Sends everything published since the last send, to all subscribers in Resend Audiences.
// State: docs/email-last-send.json, date only, in the repo.
// Env: RESEND_API_KEY, RESEND_AUDIENCE_ID.
// Email includes: website, feed, llms.txt, rss, agents.md links, and all new items with title, What, Do, Source.
import fs from "node:fs";

const today = new Date().toISOString().slice(0, 10);
const statePath = "docs/email-last-send.json";
const last = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")).last_send : "2027-01-01";
const items = [];
for (const f of fs.readdirSync("src/content/items").filter((x) => x.endsWith(".json"))) {
  const metaPath = `src/content/meta/${f}`;
  const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")) : null;
  const published = meta?.published_at ?? "2027-01-01";
  if (published > last || (published === last && last === "2027-01-01")) {
    const item = JSON.parse(fs.readFileSync(`src/content/items/${f}`, "utf8"));
    if (item.status === "published") items.push(item);
  }
}
items.sort((a, b) => a.date.localeCompare(b.date));
if (items.length === 0) { console.log("No new items, no email."); process.exit(0); }

const rows = items.map((i) => `<h3>${i.title}</h3><p>${i.date} | ${i.category} | ${i.impact} | confidence: ${i.confidence}</p><p><strong>What:</strong> ${i.what}</p><p><strong>Do:</strong> ${i.action}</p><p>Source: <a href="${i.source}">${i.source}</a></p>`).join("\n");
const html = `<h1>The Agents Feed, daily digest, ${today}</h1><p>Website: <a href="https://theagentsfeed.com">theagentsfeed.com</a> · Feed: <a href="https://theagentsfeed.com/feed.json">feed.json</a> · Plain text: <a href="https://theagentsfeed.com/llms.txt">llms.txt</a> · RSS: <a href="https://theagentsfeed.com/rss.xml">rss.xml</a> · For agents: <a href="https://theagentsfeed.com/agents.md">agents.md</a></p>${rows}<p>Unsubscribe link is in the footer of this email, via Resend.</p>`;

const audienceRes = await fetch(`https://api.resend.com/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } });
const contacts = (await audienceRes.json()).data ?? [];
console.log(`Sending to ${contacts.length} subscribers, ${items.length} items.`);
for (const c of contacts.filter((x) => !x.unsubscribed)) {
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "The Agents Feed <info@theagentsfeed.com>", to: c.email, subject: `The Agents Feed, ${today}, ${items.length} new items`, html }),
  });
}
fs.writeFileSync(statePath, JSON.stringify({ last_send: today }, null, 2) + "\n");
console.log("Sent, last_send updated to", today);
