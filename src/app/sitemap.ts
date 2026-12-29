import type { MetadataRoute } from "next";
import { GUIDE_ARTICLES, SERVICES, SITE_URL } from "@/data/site-data";

const SITE_LAST_MODIFIED = new Date("2026-12-29T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${SITE_URL}/hizmetler/${service.id}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: service.featured ? 0.9 : 0.85,
  }));

  const guideEntries: MetadataRoute.Sitemap = GUIDE_ARTICLES.map((article) => ({
    url: `${SITE_URL}/rehber/${article.id}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceEntries,
    ...guideEntries,
  ];
}
