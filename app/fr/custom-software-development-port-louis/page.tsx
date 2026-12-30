import { LocalLandingRoute, localLandingMetadata } from "@/components/localLanding/route";

export const metadata = localLandingMetadata("port-louis", "fr");

export default function Page() {
  return <LocalLandingRoute pageKey="port-louis" lang="fr" />;
}
