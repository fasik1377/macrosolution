"use client";

import { useEffect } from "react";
import type { Lang } from "@/components/i18nPaths";

// The root <html> is rendered with lang="en"; French pages switch it once loaded
// (their content is also wrapped in an element with lang="fr" in the server HTML).
export default function HtmlLang({ lang }: { lang: Lang }) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    return () => {
      root.lang = "en";
    };
  }, [lang]);
  return null;
}
