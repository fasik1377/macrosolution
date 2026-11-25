import { JsonLd, SITE_URL, homeSchema, pageMetadata } from "@/components/seo";

export const metadata = pageMetadata({
  title: "Macro Solution | ERP, POS, HRMS & IT Solutions Mauritius",
  description:
    "End-to-end IT solutions in Mauritius across ERP, POS, PRIMUS HR & payroll, document management, cloud, security, and custom software.",
  url: `${SITE_URL}/`,
  imageAlt: "Macro Solution Mauritius IT Solutions",
});

export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={homeSchema} />
      {children}
    </>
  );
}
