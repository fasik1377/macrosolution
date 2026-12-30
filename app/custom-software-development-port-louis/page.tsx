import { LocalLandingRoute, localLandingMetadata } from "@/components/localLanding/route";

export const metadata = localLandingMetadata("port-louis", "en");

export default function Page() {
  return <LocalLandingRoute pageKey="port-louis" lang="en" />;
}
