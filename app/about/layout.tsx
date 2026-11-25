import { JsonLd, SITE_URL, aboutSchema, pageMetadata } from "@/components/seo";

export const metadata = pageMetadata({
  title: "About Us | Macro Solution Mauritius",
  description:
    "Learn about Macro Solution Ltd, a Mauritius-based IT company with 18+ years of experience delivering practical software and infrastructure.",
  url: `${SITE_URL}/about`,
  imageAlt: "About Macro Solution Ltd Mauritius",
});

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={aboutSchema} />
      {children}
    </>
  );
}
