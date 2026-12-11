import { JsonLd, SITE_URL, pageMetadata, servicesSchema } from "@/components/seo";

export const metadata = pageMetadata({
  title: "Services | Macro Solution Mauritius",
  description:
    "Custom software, web and mobile apps, ERP, POS, payroll systems, cloud, document management, and IT infrastructure and security services.",
  url: `${SITE_URL}/services`,
  imageAlt: "Macro Solution IT and Software Services",
});

export default function ServicesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={servicesSchema} />
      {children}
    </>
  );
}
