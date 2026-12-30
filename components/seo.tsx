import type { Metadata } from "next";
import { langFromPath, localizePath } from "@/components/i18nPaths";
import { BLACK_RIVER_PATH, blackRiverFaqs, blackRiverSeo } from "@/components/blackRiverLanding";

export const SITE_URL = "https://www.macrosolution.mu";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630 };

type PageSeo = {
  title: string;
  description: string;
  /** Canonical URL of the page, e.g. `${SITE_URL}/about`. */
  url: string;
  imageAlt: string;
};

// Title, description, robots, canonical, Open Graph and Twitter tags for one page.
// Also links the English and French versions of the page to each other (hreflang).
export function pageMetadata({ title, description, url, imageAlt }: PageSeo): Metadata {
  const image = { ...OG_IMAGE, alt: imageAlt };
  const path = url.startsWith(SITE_URL) ? url.slice(SITE_URL.length) || "/" : "/";
  const lang = langFromPath(path);
  const englishUrl = `${SITE_URL}${localizePath(path, "en")}`;
  const frenchUrl = `${SITE_URL}${localizePath(path, "fr")}`;

  return {
    title,
    description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: {
      canonical: url,
      languages: { "en-MU": englishUrl, "fr-MU": frenchUrl, "x-default": englishUrl },
    },
    openGraph: {
      type: "website",
      locale: lang === "fr" ? "fr_MU" : "en_MU",
      alternateLocale: lang === "fr" ? ["en_MU"] : ["fr_MU"],
      siteName: "Macro Solution",
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const telephones = ["+230 57680 610", "+230 5763 2872"];
const address = {
  "@type": "PostalAddress",
  streetAddress: "9th Floor, Astor Court, Block B, Lislet Geoffrey St",
  addressLocality: "Port Louis",
  addressCountry: "MU",
};
const mauritius = { "@type": "Country", name: "Mauritius" };

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Macro Solution Ltd",
      url: `${SITE_URL}/`,
      description:
        "Macro Solution Ltd is a Mauritius-based IT solutions company delivering ERP, POS, HRMS, payroll, document management, custom software, cloud, cybersecurity and IT infrastructure solutions.",
      email: "info@macrosolution.mu",
      telephone: telephones,
      address,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+230 57680 610",
        email: "info@macrosolution.mu",
        contactType: "customer support",
        areaServed: "MU",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: "Macro Solution",
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-MU",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Macro Solution | ERP, POS, HRMS & IT Solutions Mauritius",
      description:
        "End-to-end IT solutions in Mauritius across ERP, POS, PRIMUS HR & payroll, document management, cloud, security, and custom software.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      inLanguage: "en-MU",
    },
  ],
};

export const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: "About Us | Macro Solution Mauritius",
      description:
        "Learn about Macro Solution Ltd, a Mauritius-based IT company with 18+ years of experience delivering practical software and infrastructure.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mainEntity: { "@id": ORGANIZATION_ID },
      inLanguage: "en-MU",
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Macro Solution Ltd",
      url: `${SITE_URL}/`,
      description:
        "A Mauritius-based technology partner providing customized IT solutions, enterprise software, HR and payroll systems, infrastructure and business automation.",
      email: "info@macrosolution.mu",
      telephone: telephones,
      address,
    },
  ],
};

const productList: [string, string][] = [
  ["Primus HRMS Mauritius", "HR and payroll management software covering PAYE, CSG, NSF, payslips, leave, time and attendance and employee management."],
  ["Primus POS Mauritius", "Customizable point-of-sale software for small and medium-sized businesses, including single-outlet and multi-store retail."],
  ["Primus Stock & Inventory", "Stock and inventory management software for tracking stock levels, movements, purchases and valuations."],
];

export const productsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/products#webpage`,
      url: `${SITE_URL}/products`,
      name: "Products | Macro Solution Mauritius",
      description:
        "Explore Primus HRMS, Primus POS, and Primus Stock & Inventory: business software built for companies in Mauritius.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mainEntity: { "@id": `${SITE_URL}/products#product-list` },
      inLanguage: "en-MU",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/products#product-list`,
      name: "Macro Solution Product Portfolio",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: productList.length,
      itemListElement: productList.map(([name, description], index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "Product", name, description, brand: { "@id": ORGANIZATION_ID } },
      })),
    },
  ],
};

const serviceList: [string, string][] = [
  ["Enterprise Resource Planning (ERP)", "Business ERP solutions connecting finance, stock, sales, purchasing and operations."],
  ["POS Software Solutions", "Customizable point-of-sale systems for retail businesses and multi-store operations."],
  ["Payroll & HR Software", "Payroll automation, employee management, leave, attendance and statutory reporting solutions."],
  ["Mobile Application Development", "Mobile application development for Android, iOS and business requirements."],
  ["Web Application Development", "Business websites, web portals, dashboards, e-commerce and digital platforms."],
  ["Custom Software Development", "Tailor-made software applications designed around business workflows and operational requirements."],
  ["Cloud & Document Management", "Cloud, hosting, backup and document management implementation and support."],
  ["IT Security, Hardware & Networks", "IT infrastructure, network solutions, hardware support and cybersecurity services."],
];

export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: "Services | Macro Solution Mauritius",
      description:
        "Custom software, web and mobile apps, ERP, POS, payroll systems, cloud, document management, and IT infrastructure and security services.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mainEntity: { "@id": `${SITE_URL}/services#service-catalog` },
      inLanguage: "en-MU",
    },
    {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/services#service-catalog`,
      name: "Macro Solution IT Services",
      itemListElement: serviceList.map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          description,
          provider: { "@id": ORGANIZATION_ID },
          areaServed: mauritius,
        },
      })),
    },
  ],
};

export function serviceDetailSchema({ slug, name, description }: { slug: string; name: string; description: string }) {
  const url = `${SITE_URL}/services/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${name} | Macro Solution Mauritius`,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#service` },
        inLanguage: "en-MU",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
            { "@type": "ListItem", position: 3, name, item: url },
          ],
        },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        description,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: mauritius,
      },
    ],
  };
}

export const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: `${SITE_URL}/contact`,
      name: "Contact Us | Macro Solution Mauritius",
      description:
        "Contact Macro Solution Ltd in Mauritius for ERP, POS, payroll, DMS, custom software development and IT support inquiries.",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": ORGANIZATION_ID },
      inLanguage: "en-MU",
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Macro Solution Ltd",
      url: `${SITE_URL}/`,
      email: "info@macrosolution.mu",
      telephone: telephones,
      address,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "Sales inquiries",
          email: "info@macrosolution.mu",
          telephone: "+230 57680 610",
          areaServed: "MU",
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          contactType: "Customer support",
          email: "info@macrosolution.mu",
          telephone: "+230 5763 2872",
          areaServed: "MU",
          availableLanguage: "English",
        },
      ],
    },
  ],
};

const blackRiverUrl = `${SITE_URL}${BLACK_RIVER_PATH}`;

export const blackRiverSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${blackRiverUrl}#webpage`,
      url: blackRiverUrl,
      name: blackRiverSeo.title,
      description: blackRiverSeo.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${blackRiverUrl}#service` },
      inLanguage: "en-MU",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Custom Software Development in Black River", item: blackRiverUrl },
        ],
      },
    },
    {
      "@type": "Service",
      "@id": `${blackRiverUrl}#service`,
      name: "Custom Software Development in Black River",
      serviceType: "Custom Software Development",
      description: blackRiverSeo.serviceDescription,
      url: blackRiverUrl,
      provider: {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Macro Solution Ltd",
        url: `${SITE_URL}/`,
        email: "info@macrosolution.mu",
        telephone: "+23057680610",
        address,
      },
      areaServed: [{ "@type": "Place", name: "Black River, Mauritius" }, mauritius],
    },
    {
      "@type": "FAQPage",
      "@id": `${blackRiverUrl}#faq`,
      mainEntity: blackRiverFaqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

// Local landing pages (Port Louis, Vacoas-Phoenix, ...): WebPage, Service, BreadcrumbList and FAQPage,
// in the page's language. `path` is the page's own path (/fr/... for French).
export function localLandingSchema({
  path,
  lang,
  city,
  content,
}: {
  path: string;
  lang: "en" | "fr";
  city: string;
  content: {
    seo: { title: string; description: string };
    serviceName: string;
    breadcrumb: { home: string; services: string };
    faq: { items: { question: string; answer: string }[] };
  };
}) {
  const url = `${SITE_URL}${path}`;
  const inLanguage = lang === "fr" ? "fr-MU" : "en-MU";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Macro Solution Ltd",
        url: `${SITE_URL}/`,
        email: "info@macrosolution.mu",
        telephone: telephones,
        address,
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: content.seo.title,
        description: content.seo.description,
        inLanguage,
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#service` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: content.serviceName,
        serviceType: "Custom software development",
        description: content.seo.description,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: [{ "@type": "City", name: city }, mauritius],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: content.breadcrumb.home, item: `${SITE_URL}${localizePath("/", lang)}` },
          { "@type": "ListItem", position: 2, name: content.breadcrumb.services, item: `${SITE_URL}${localizePath("/services", lang)}` },
          { "@type": "ListItem", position: 3, name: content.serviceName, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        isPartOf: { "@id": `${url}#webpage` },
        inLanguage,
        mainEntity: content.faq.items.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}
