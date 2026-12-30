// Shared shape for the local SEO landing pages ("Software development company in <city>").
// Each page file exports one LocalLandingPage with English and French content of identical shape.
// Link hrefs are internal English paths ("/services/pos"); the view localizes them for French pages.

export type LocalLink = { label: string; href: string };
export type LocalTile = { title: string; text: string; link?: LocalLink };
export type LocalFaq = { question: string; answer: string };

export type LocalLandingContent = {
  seo: { title: string; description: string; imageAlt: string };
  /** Service name used in the structured data, e.g. "Software Development in Port Louis". */
  serviceName: string;
  breadcrumb: { home: string; services: string; current: string };
  hero: { kicker: string; title: string; text: string; primary: string; call: string; note: string };
  intro: {
    title: string;
    paragraphs: string[];
    aside: { title: string; items: string[]; text: string; link: LocalLink };
  };
  services: { kicker: string; title: string; intro: string; tiles: LocalTile[] };
  primus: { kicker: string; title: string; text: string; tiles: LocalTile[]; cta: string };
  industries: { kicker: string; title: string; intro: string; tiles: LocalTile[] };
  planning: { title: string; paragraphs: string[]; aside: { title: string; items: string[] } };
  process: { kicker: string; title: string; intro: string; stepLabel: string; steps: { title: string; text: string }[] };
  why: {
    title: string;
    paragraphs: string[];
    points: string[];
    /** Closing sentence: before + [aboutLabel → /about] + middle + [servicesLabel → /services] + after. */
    closing: { before: string; aboutLabel: string; middle: string; servicesLabel: string; after: string };
  };
  faq: { kicker: string; title: string; items: LocalFaq[] };
  contact: {
    kicker: string;
    title: string;
    text: string;
    primary: string;
    email: string;
    officeTitle: string;
    formSource: string;
  };
};

export type LocalLandingPage = {
  /** English URL path, e.g. "/custom-software-development-port-louis". French lives under /fr. */
  path: string;
  /** City name for the structured data's areaServed. */
  city: string;
  en: LocalLandingContent;
  fr: LocalLandingContent;
};
