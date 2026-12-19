import type { Metadata, Viewport } from "next";
import ChristmasEffects from "@/components/ChristmasEffects";
import OffscreenAnimationPauser from "@/components/OffscreenAnimationPauser";
import { SITE_URL } from "@/components/seo";
import "./globals.css";

// Defaults; each page's layout sets its own title, description, canonical, social tags and schema.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Macro Solution | ERP, POS, HRMS & IT Solutions Mauritius",
  description:
    "End-to-end IT solutions in Mauritius across ERP, POS, PRIMUS HR & payroll, document management, cloud, security, and custom software.",
  icons: {
    icon: "/logo-mark.png",
    shortcut: "/logo-mark.png",
    apple: "/logo-mark.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        {children}
        <ChristmasEffects />
        <OffscreenAnimationPauser />
      </body>
    </html>
  );
}
