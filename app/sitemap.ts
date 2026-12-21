import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/seo";
import { services } from "@/components/companyProfile";
import { BLACK_RIVER_PATH } from "@/components/blackRiverLanding";

// Served at /sitemap.xml (referenced from public/robots.txt and public/llms.txt).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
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
  ];
}
