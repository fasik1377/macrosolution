import { portLouisPage } from "@/components/localLanding/portLouis";
import { vacoasPhoenixPage } from "@/components/localLanding/vacoasPhoenix";

// Local SEO landing pages, keyed by a short id. Add a new city here and give it a route under
// app/<path>/page.tsx and app/fr/<path>/page.tsx (see the Port Louis routes for the pattern).
export const localLandingPages = {
  "port-louis": portLouisPage,
  "vacoas-phoenix": vacoasPhoenixPage,
};

export type LocalLandingKey = keyof typeof localLandingPages;
