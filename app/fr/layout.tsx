import type { Metadata } from "next";
import HtmlLang from "@/components/HtmlLang";

// French version of the site: every page under /fr reuses the English page components,
// which read the language from the URL (see components/useLang.ts).
export const metadata: Metadata = {
  title: "Macro Solution | ERP, POS, RH & solutions informatiques à Maurice",
  description:
    "Solutions informatiques complètes à Maurice : ERP, POS, paie et RH PRIMUS, gestion documentaire, cloud, sécurité et logiciels sur mesure.",
};

export default function FrenchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="fr" className="contents">
      <HtmlLang lang="fr" />
      {children}
    </div>
  );
}
