import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ServiceDetailView from "@/components/ServiceDetailView";
import { services } from "@/components/companyProfile";
import { SITE_URL, pageMetadata } from "@/components/seo";
import { getService } from "@/components/serviceDetails";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug, "fr");
  if (!service) return {};

  return pageMetadata({
    title: `${service.title} | Macro Solution Maurice`,
    description: service.seoDescription,
    url: `${SITE_URL}/fr/services/${slug}`,
    imageAlt: `${service.title} - Macro Solution`,
  });
}

export default async function FrenchServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  if (!getService(slug)) notFound();
  return <ServiceDetailView slug={slug} />;
}
