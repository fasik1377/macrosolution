import BlackRiverLandingView from "@/components/BlackRiverLandingView";
import { BLACK_RIVER_PATH, blackRiverSeo } from "@/components/blackRiverLanding";
import { JsonLd, SITE_URL, blackRiverSchema, pageMetadata } from "@/components/seo";

// Local SEO landing page: "custom software development company in Black River, Mauritius".
export const metadata = pageMetadata({
  title: blackRiverSeo.title,
  description: blackRiverSeo.description,
  url: `${SITE_URL}${BLACK_RIVER_PATH}`,
  imageAlt: "Custom software development in Black River, Mauritius - Macro Solution",
});

export default function BlackRiverLandingPage() {
  return (
    <>
      <JsonLd data={blackRiverSchema} />
      <BlackRiverLandingView />
    </>
  );
}
