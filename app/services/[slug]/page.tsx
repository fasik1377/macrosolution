import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ServiceDetailView from "@/components/ServiceDetailView";
import { services } from "@/components/companyProfile";
import { JsonLd, SITE_URL, pageMetadata, serviceDetailSchema } from "@/components/seo";
import { getService } from "@/components/serviceDetails";

type Props = { params: Promise<{ slug: string }> };

// Only the slugs listed in companyProfile exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return pageMetadata({
    title: `${service.title} | Macro Solution Mauritius`,
    description: service.seoDescription,
    url: `${SITE_URL}/services/${slug}`,
    imageAlt: `${service.title} - Macro Solution`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceDetailSchema({ slug, name: service.title, description: service.seoDescription })} />
      <ServiceDetailView slug={slug} />
    </>
  );
}
