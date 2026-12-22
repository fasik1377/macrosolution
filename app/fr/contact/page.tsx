import { SITE_URL, pageMetadata } from "@/components/seo";

export { default } from "@/app/contact/page";

export const metadata = pageMetadata({
  title: "Contact | Macro Solution Maurice",
  description:
    "Contactez Macro Solution Ltd à Maurice pour vos demandes d'ERP, de POS, de paie, de gestion documentaire, de développement sur mesure et de support informatique.",
  url: `${SITE_URL}/fr/contact`,
  imageAlt: "Contacter Macro Solution Maurice",
});
