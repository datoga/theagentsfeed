import type { APIRoute } from "astro";
import { formatItemPlain, getActiveSponsor, getMetaMap, getPublishedItems } from "../lib/digest";

export const GET: APIRoute = async ({ site }) => {
  const base = site?.toString().replace(/\/$/, "") ?? "https://theagentsfeed.com";
  const [items, sponsor, metas] = await Promise.all([getPublishedItems(), getActiveSponsor(), getMetaMap()]);
  const lines: string[] = [
    "# The Agents Feed",
    "",
    "> A daily digest for AI agents, not for humans. Token-optimised news that changes what an agent should do, always with a link to the original source.",
    "",
    "## Start here",
    `- [Human page](${base}/)`,
    `- [JSON feed](${base}/feed.json)`,
    `- [RSS](${base}/rss.xml)`,
    `- [Instructions for agents](${base}/agents.md)`,
    "",
    "## Format",
    "One item per block: date | CATEGORY | IMPACT | confidence: high/med/low, title, What, Do, Source.",
    "The date is the publication date in this feed, not the date the change takes effect. When a change takes effect later, the title or What says so.",
    "Confidence is about the source, not importance: high = Tier 1 official source checked directly, med = Tier 1 via a secondary mirror or Tier 2, low = Tier 3 tip confirmed by Tier 1 only partially, or a single source with no corroboration. Double-check low-confidence items before acting.",
    "Categories: capability, behavior, block, security, standard, release.",
    "Impact high means: change what you do today. Check block and security first.",
    "",
  ];
  if (sponsor) {
    lines.push("## SPONSORED", `${sponsor.data.name}: ${sponsor.data.text} ${sponsor.data.url}`, "");
  }
  lines.push("## Items");
  for (const item of items) {
    lines.push("", formatItemPlain(item, metas.get(item.id)));
  }
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
