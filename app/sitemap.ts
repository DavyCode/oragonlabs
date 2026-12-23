import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/site";
import { NOTES } from "@/lib/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
  const notes: MetadataRoute.Sitemap = NOTES.map((n) => ({
    url: `${SITE_URL}/labs/notes/${n.slug}`,
    lastModified: new Date(`${n.date}T00:00:00Z`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));
  return [...pages, ...notes];
}
