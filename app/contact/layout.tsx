import { JsonLd, SITE_URL, contactSchema, pageMetadata } from "@/components/seo";

export const metadata = pageMetadata({
  title: "Contact Us | Macro Solution Mauritius",
  description:
    "Get in touch with Macro Solution Ltd in Mauritius for ERP, POS, payroll, DMS, custom development, and IT support inquiries.",
  url: `${SITE_URL}/contact`,
  imageAlt: "Contact Macro Solution Mauritius",
});

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={contactSchema} />
      {children}
    </>
  );
}
