import type { MetadataRoute } from "next";
import { locales, caseSlugs } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const b = process.env.SITE_URL ?? "http://localhost:3500"; const now = new Date();
  const pages: [string, number][] = [["", 1], ["/cv", 0.7], ...caseSlugs().map((s) => [`/work/${s}`, 0.8] as [string, number])];
  return pages.flatMap(([p, priority]) => locales.map((l) => ({ url: `${b}/${l}${p}`, lastModified: now, priority, alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${b}/${x}${p}`])) } })));
}
