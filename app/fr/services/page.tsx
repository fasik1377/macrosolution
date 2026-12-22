import { SITE_URL, pageMetadata } from "@/components/seo";

export { default } from "@/app/services/(overview)/page";

export const metadata = pageMetadata({
  title: "Services | Macro Solution Maurice",
  description:
    "Logiciels sur mesure, applications web et mobiles, ERP, POS, paie, cloud, gestion documentaire, infrastructure et sécurité informatique à Maurice.",
  url: `${SITE_URL}/fr/services`,
  imageAlt: "Services informatiques de Macro Solution Maurice",
});
