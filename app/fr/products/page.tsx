import { SITE_URL, pageMetadata } from "@/components/seo";

export { default } from "@/app/products/page";

export const metadata = pageMetadata({
  title: "Produits | Macro Solution Maurice",
  description:
    "Découvrez Primus HRMS, Primus POS et Primus Stock & Inventory : des logiciels de gestion conçus pour les entreprises à Maurice.",
  url: `${SITE_URL}/fr/products`,
  imageAlt: "Produits PRIMUS de Macro Solution Maurice",
});
