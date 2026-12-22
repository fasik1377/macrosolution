import { SITE_URL, pageMetadata } from "@/components/seo";

export { default } from "@/app/(home)/page";

export const metadata = pageMetadata({
  title: "Macro Solution | ERP, POS, RH & solutions informatiques à Maurice",
  description:
    "Solutions informatiques complètes à Maurice : ERP, POS, paie et RH PRIMUS, gestion documentaire, cloud, sécurité et logiciels sur mesure.",
  url: `${SITE_URL}/fr`,
  imageAlt: "Macro Solution, solutions informatiques à Maurice",
});
