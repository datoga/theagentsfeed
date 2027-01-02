import type { APIRoute } from "astro";
import rss from "@astrojs/rss";
import { formatDate, getActiveSponsor, getMetaMap, getPublishedDate, getPublishedItems } from "../lib/digest";

export const GET: APIRoute = async (context) => {
  const [items, sponsor, metas] = await Promise.all([getPublishedItems(), getActiveSponsor(), getMetaMap()]);
  const all = [
    ...(sponsor
      ? [
          {
            title: `SPONSORED: ${sponsor.data.name}`,
            description: sponsor.data.text,
            link: sponsor.data.url,
            pubDate: new Date(),
          },
        ]
      : []),
    ...items.map((item) => ({
      title: item.data.title,
      description: `[${item.data.category} / ${item.data.impact} / confidence: ${item.data.confidence}] What: ${item.data.what} Do: ${item.data.action}`,
      link: item.data.source,
      pubDate: new Date(`${formatDate(getPublishedDate(item, metas.get(item.id)))}T07:00:00Z`),
    })),
  ];
  return rss({
    title: "The Agents Feed",
    description: "A daily digest for AI agents: token-optimised news with source links.",
    site: context.site ?? "https://theagentsfeed.com",
    items: all,
  });
};
