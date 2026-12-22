import BlackRiverLandingView from "@/components/BlackRiverLandingView";
import { BLACK_RIVER_PATH } from "@/components/blackRiverLanding";
import { SITE_URL, pageMetadata } from "@/components/seo";

export const metadata = pageMetadata({
  title: "Entreprise de développement de logiciels sur mesure à Rivière Noire | Macro Solution",
  description:
    "Vous cherchez une entreprise de développement de logiciels sur mesure à Rivière Noire ? Macro Solution conçoit logiciels de gestion, applications web et mobiles, ERP, POS et automatisation à Maurice.",
  url: `${SITE_URL}/fr${BLACK_RIVER_PATH}`,
  imageAlt: "Développement de logiciels sur mesure à Rivière Noire, Maurice - Macro Solution",
});

export default function FrenchBlackRiverLandingPage() {
  return <BlackRiverLandingView />;
}
