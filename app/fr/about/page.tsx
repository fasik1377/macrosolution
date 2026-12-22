import { SITE_URL, pageMetadata } from "@/components/seo";

export { default } from "@/app/about/page";

export const metadata = pageMetadata({
  title: "À propos | Macro Solution Maurice",
  description:
    "Découvrez Macro Solution Ltd, une entreprise informatique mauricienne qui livre des logiciels et des infrastructures pratiques depuis plus de 18 ans.",
  url: `${SITE_URL}/fr/about`,
  imageAlt: "À propos de Macro Solution Ltd Maurice",
});
