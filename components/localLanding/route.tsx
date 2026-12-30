import LocalLandingView from "@/components/localLanding/LocalLandingView";
import { localLandingPages, type LocalLandingKey } from "@/components/localLanding";
import { localizePath, type Lang } from "@/components/i18nPaths";
import { JsonLd, SITE_URL, localLandingSchema, pageMetadata } from "@/components/seo";

// Server helpers shared by the local landing routes (app/<path>/page.tsx and app/fr/<path>/page.tsx).

export function localLandingMetadata(pageKey: LocalLandingKey, lang: Lang) {
  const page = localLandingPages[pageKey];
  const content = page[lang];
  return pageMetadata({
    title: content.seo.title,
    description: content.seo.description,
    url: `${SITE_URL}${localizePath(page.path, lang)}`,
    imageAlt: content.seo.imageAlt,
  });
}

export function LocalLandingRoute({ pageKey, lang }: { pageKey: LocalLandingKey; lang: Lang }) {
  const page = localLandingPages[pageKey];
  return (
    <>
      <JsonLd data={localLandingSchema({ path: localizePath(page.path, lang), lang, city: page.city, content: page[lang] })} />
      <LocalLandingView pageKey={pageKey} />
    </>
  );
}
