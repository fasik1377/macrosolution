import { JsonLd, SITE_URL, pageMetadata, productsSchema } from "@/components/seo";

export const metadata = pageMetadata({
  title: "Products | Macro Solution Mauritius",
  description:
    "Explore Primus HRMS, Primus POS, and Primus Stock & Inventory: business software built for companies in Mauritius.",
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
