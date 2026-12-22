// Language helpers that work on both the server and the client.
// English pages keep their existing URLs (/about); French pages live under /fr (/fr/about).

export type Lang = "en" | "fr";
export const LANGS: Lang[] = ["en", "fr"];

export function isFrenchPath(pathname: string) {
  return pathname === "/fr" || pathname.startsWith("/fr/") || pathname.startsWith("/fr#") || pathname.startsWith("/fr?");
}

export function langFromPath(pathname: string): Lang {
  return isFrenchPath(pathname) ? "fr" : "en";
}

/** "/fr/about" -> "/about", "/fr" -> "/". English paths are returned unchanged. */
export function stripLangPrefix(pathname: string) {
  if (!isFrenchPath(pathname)) return pathname;
  const rest = pathname.slice(3);
  return rest.startsWith("/") ? rest : `/${rest}`;
}

/**
 * Turns an internal path into the same page in `lang`: localizePath("/about", "fr") -> "/fr/about".
 * External links, mailto:, tel: and same-page anchors (#contact) are returned unchanged.
 */
export function localizePath(path: string, lang: Lang) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const english = stripLangPrefix(path);
  if (lang === "en") return english;
  const cut = english.search(/[?#]/);
  const base = cut === -1 ? english : english.slice(0, cut);
  const suffix = cut === -1 ? "" : english.slice(cut);
  return `${base === "/" ? "/fr" : `/fr${base}`}${suffix}`;
}
