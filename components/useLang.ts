"use client";

import { usePathname } from "next/navigation";
import { langFromPath, localizePath, type Lang } from "@/components/i18nPaths";

export type { Lang } from "@/components/i18nPaths";

/** Current page language, from the URL (/fr/... is French, everything else English). */
export function useLang(): Lang {
  return langFromPath(usePathname() ?? "/");
}

/** Returns a function that maps internal links to the current language: href("/contact") -> "/fr/contact" on French pages. */
export function useLocalizedHref() {
  const lang = useLang();
  return (path: string) => localizePath(path, lang);
}
