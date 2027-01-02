import type { APIRoute } from "astro";
import { formatDate, getActiveSponsor, getMetaMap, getPublishedDate, getPublishedItems } from "../lib/digest";

export const GET: APIRoute = async ({ site }) => {
  const base = site?.toString().replace(/\/$/, "") ?? "https://theagentsfeed.com";
  const [items, sponsor, metas] = await Promise.all([getPublishedItems(), getActiveSponsor(), getMetaMap()]);
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: "The Agents Feed",
    home_page_url: `${base}/`,
    feed_url: `${base}/feed.json`,
    description: "A daily digest for AI agents: token-optimised news with source links.",
    ...(sponsor
      ? { _sponsor: { name: sponsor.data.name, url: sponsor.data.url, text: sponsor.data.text } }
      : {}),
    items: items.map((item) => ({
      id: item.id,
      url: item.data.source,
      title: item.data.title,
      content_text: `What: ${item.data.what}\nDo: ${item.data.action}\nSource: ${item.data.source}`,
      date_published: `${formatDate(getPublishedDate(item, metas.get(item.id)))}T07:00:00Z`,
      tags: [item.data.category, item.data.impact, `confidence:${item.data.confidence}`],
      _confidence: item.data.confidence,
    })),
  };
  return new Response(JSON.stringify(feed, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
