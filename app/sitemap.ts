import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/seo";
import { services } from "@/components/companyProfile";
import { BLACK_RIVER_PATH } from "@/components/blackRiverLanding";
import { localLandingPages } from "@/components/localLanding";
import { localizePath } from "@/components/i18nPaths";

// Served at /sitemap.xml (referenced from public/robots.txt and public/llms.txt).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const englishPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/products`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/services`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...services.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}${BLACK_RIVER_PATH}`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...Object.values(localLandingPages).map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  // Every page also exists in French under /fr. Each entry lists both versions (hreflang).
  return englishPages.flatMap((page) => {
    const path = page.url.slice(SITE_URL.length) || "/";
    const languages = { "en-MU": page.url, "fr-MU": `${SITE_URL}${localizePath(path, "fr")}` };
    return [
      { ...page, alternates: { languages } },
      { ...page, url: languages["fr-MU"], priority: Math.max(0.5, (page.priority ?? 0.5) - 0.1), alternates: { languages } },
    ];
  });
}
