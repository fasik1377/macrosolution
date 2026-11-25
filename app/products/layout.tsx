import { JsonLd, SITE_URL, pageMetadata, productsSchema } from "@/components/seo";

export const metadata = pageMetadata({
  title: "Products | Macro Solution Mauritius",
  description:
    "Explore POS, Optical POS, Payroll & HR Management, ERP, Document Management, and Biometric Time & Attendance solutions in Mauritius.",
  url: `${SITE_URL}/products`,
  imageAlt: "Macro Solution Business Software Products",
});

export default function ProductsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={productsSchema} />
      {children}
    </>
  );
}
