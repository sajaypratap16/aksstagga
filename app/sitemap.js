import { siteUrl } from "../lib/seo";
import { getPublishedContent } from "../lib/supabase/content";
import { categories, collections, pieces, journalEntries } from "../lib/site-content";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const base = siteUrl();
  if (!base) return [];
  const resources = [
    ["categories", categories], ["collections", collections],
    ["pieces", pieces], ["journal", journalEntries],
  ];
  const paths = ["/", "/atelier", "/contact", ...resources.map(([name]) => `/${name}`)];
  const entries = await Promise.all(resources.map(async ([name, fallback]) => {
    const rows = await getPublishedContent(name);
    return (rows ?? fallback).map(({ slug }) => `/${name}/${encodeURIComponent(slug)}`);
  }));
  return [...paths, ...entries.flat()].map((path) => ({ url: new URL(path, base).href }));
}
