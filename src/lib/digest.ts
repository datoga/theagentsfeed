import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type DigestItem = CollectionEntry<"items">;
export type DigestMeta = CollectionEntry<"meta">["data"];
export type SponsorEntry = CollectionEntry<"sponsor">;

// The item announcing the launch of the feed itself. It was the first one
// generated, so it always goes last in the list.
export const LAUNCH_ITEM_ID = "2027-01-01-agents-index-relaunch";

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function getMetaMap(): Promise<Map<string, DigestMeta>> {
  const all = await getCollection("meta");
  return new Map(all.map((m) => [m.id.replace(/\.json$/, ""), m.data]));
}

// The date shown everywhere is the publication date: when the item appeared
// in the feed (meta.published_at). The item's own `date` is when the change
// happens or happened, which can be in the future, and is not what readers
// see. Falls back to the item date when there is no metadata yet.
export function getPublishedDate(item: DigestItem, meta?: DigestMeta | null): Date {
  return meta?.published_at ?? item.data.date;
}

export async function getPublishedItems(): Promise<DigestItem[]> {
  const [all, metas] = await Promise.all([getCollection("items"), getMetaMap()]);
  return all
    .filter((item) => item.data.status === "published")
    .sort((a, b) => {
      // The launch item is the first one ever generated, so it goes last,
      // at the bottom of the history, even though it shares the 2027-01-01
      // publication date with the rest of the first batch.
      if (a.id === LAUNCH_ITEM_ID) return 1;
      if (b.id === LAUNCH_ITEM_ID) return -1;
      const pa = getPublishedDate(a, metas.get(a.id)).getTime();
      const pb = getPublishedDate(b, metas.get(b.id)).getTime();
      if (pb !== pa) return pb - pa;
      return b.data.date.getTime() - a.data.date.getTime();
    });
}

export async function getItemMeta(id: string) {
  const all = await getCollection("meta");
  return all.find((m) => m.id.replace(/\.json$/, "") === id) ?? null;
}

export async function getActiveSponsor(): Promise<SponsorEntry | null> {
  const all = await getCollection("sponsor");
  return all.find((s) => s.data.active) ?? null;
}

export function formatItemPlain(item: DigestItem, meta?: DigestMeta | null): string {
  const d = item.data;
  const by = meta ? ` | by ${meta.author}` : "";
  const pr = meta?.pr_url ? ` | PR: ${meta.pr_url}` : "";
  return [
    `${formatDate(getPublishedDate(item, meta))} | ${d.category.toUpperCase()} | ${d.impact.toUpperCase()} | confidence: ${d.confidence}${by}`,
    d.title,
    `What: ${d.what}`,
    `Do: ${d.action}`,
    `Source: ${d.source}${pr}`,
  ].join("\n");
}
