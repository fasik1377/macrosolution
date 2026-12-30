import { LocalLandingRoute, localLandingMetadata } from "@/components/localLanding/route";

export const metadata = localLandingMetadata("vacoas-phoenix", "fr");

export default function Page() {
  return <LocalLandingRoute pageKey="vacoas-phoenix" lang="fr" />;
}
