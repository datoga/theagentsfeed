import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type DigestItem = CollectionEntry<"items">;
export type SponsorEntry = CollectionEntry<"sponsor">;

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function getPublishedItems(): Promise<DigestItem[]> {
  const all = await getCollection("items");
  return all
    .filter((item) => item.data.status === "published")
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getItemMeta(id: string) {
  const all = await getCollection("meta");
  return all.find((m) => m.id.replace(/\.json$/, "") === id) ?? null;
}

export async function getActiveSponsor(): Promise<SponsorEntry | null> {
  const all = await getCollection("sponsor");
  return all.find((s) => s.data.active) ?? null;
}

export function formatItemPlain(item: DigestItem, meta?: { author: string; pr_url?: string } | null): string {
  const d = item.data;
  const by = meta ? ` | by ${meta.author}` : "";
  const pr = meta?.pr_url ? ` | PR: ${meta.pr_url}` : "";
  return [
    `${formatDate(d.date)} | ${d.category.toUpperCase()} | ${d.impact.toUpperCase()} | confidence: ${d.confidence}${by}`,
    d.title,
    `What: ${d.what}`,
    `Do: ${d.action}`,
    `Source: ${d.source}${pr}`,
  ].join("\n");
}
