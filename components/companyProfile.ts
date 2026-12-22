import {
  Boxes,
  Cloud,
  Code2,
  Database,
  Globe,
  MonitorSmartphone,
  Shield,
  ShoppingCart,
  Smartphone,
  Users,
} from "lucide-react";

export const company = {
  name: "Macro Solution",
  tagline: "User friendly applications at affordable prices",
  location: "Mauritius",
  address: "9th Floor, Astor Court, Block B, Lislet Geoffrey St, Port Louis, Mauritius",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Astor+Court%2C+Port+Louis%2C+Mauritius",
  email: "info@macrosolution.mu",
  phone: "+230 57680 610 / +230 5763 2872",
  intro:
    "Macro Solution is a company registered under the laws of Mauritius. We help organizations realize their business visions and goals through innovative, high quality, customized IT solutions.",
  mission:
    "To design, create, and implement world class IT management software that improves productivity, competitiveness, and innovation.",
  vision:
    "To become one of the leading software and IT solutions companies in the region.",
};

export const profileHighlights = [
  "Company registered under the laws of Mauritius.",
  "User friendly applications delivered at affordable prices.",
  "Customized IT solutions shaped around business vision, workflows, and growth goals.",
  "Software, cloud, document management, security, hardware, and network support under one technology partner.",
];

export const services = [
  {
    slug: "enterprise-resource-planning",
    title: "Enterprise Resource Planning",
    description:
      "End-to-end ERP solutions for business sectors that need connected finance, stock, sales, purchasing, and operations.",
    icon: Database,
  },
  {
    slug: "pos",
    title: "POS",
    description:
      "Easy-to-use, highly customizable point-of-sale software for small, medium, single-store, and multi-store retailers.",
    icon: MonitorSmartphone,
  },
  {
    slug: "payroll-hr-software",
    title: "Payroll & HR Software",
    description:
      "Payroll, PAYE, CSG, NSF, customized payslips, reports, leave, time, attendance, and employee management.",
    icon: Users,
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    description:
      "Cost-effective iOS, Android, and Windows mobile applications that help teams, customers, and field users work from anywhere.",
    icon: Smartphone,
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    description:
      "Fast, maintainable web platforms for portals, dashboards, e-commerce, internal systems, and digital service delivery.",
    icon: Globe,
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    description:
      "Tailor-made business systems built around your workflows, users, and operational edge cases.",
    icon: Code2,
  },
  {
    slug: "cloud-document-management",
    title: "Cloud & Document Management",
    description:
      "Affordable cloud, hosting, backup, licensing, implementation, and document management support for every organization size.",
    icon: Cloud,
  },
  {
    slug: "it-security-hardware-networks",
    title: "IT Security, Hardware & Networks",
    description:
      "End-to-end data protection, infrastructure security, compliance, hardware supply, and network solutions.",
    icon: Shield,
  },
];

export const products = [
  {
    title: "Primus HRMS Mauritius",
    description:
      "Complete HR and payroll management: PAYE, CSG, NSF, customized payslips, reports, leave, time and attendance, and employee records.",
    icon: Users,
  },
  {
    title: "Primus POS Mauritius",
    description:
      "A simple, highly customizable point-of-sale system for small and medium-sized businesses, from single outlets to multi-store retail.",
    icon: ShoppingCart,
  },
  {
    title: "Primus Stock & Inventory",
    description:
      "Track stock levels, movements, purchases, and valuations in real time so you always know what you have and where it is.",
    icon: Boxes,
  },
];

export const valueCards = [
  {
    title: "Innovation",
    text: "Practical technology that helps businesses modernize operations without unnecessary complexity.",
  },
  {
    title: "Affordability",
    text: "Cost-effective software and IT services designed for real business budgets.",
  },
  {
    title: "Customization",
    text: "Solutions shaped around each organization's workflows, users, and operational goals.",
  },
];

// ---------------------------------------------------------------------------
// French versions. Same order, slugs and icons as the English data above.

const companyFr = {
  ...company,
  tagline: "Des applications conviviales à des prix abordables",
  location: "Maurice",
  address: "9e étage, Astor Court, Bloc B, Lislet Geoffrey St, Port-Louis, Maurice",
  intro:
    "Macro Solution est une société enregistrée selon les lois de Maurice. Nous aidons les organisations à concrétiser leur vision et leurs objectifs grâce à des solutions informatiques innovantes, de haute qualité et sur mesure.",
  mission:
    "Concevoir, créer et mettre en œuvre des logiciels de gestion informatique de classe mondiale qui améliorent la productivité, la compétitivité et l'innovation.",
  vision: "Devenir l'une des principales entreprises de logiciels et de solutions informatiques de la région.",
};

const profileHighlightsFr = [
  "Société enregistrée selon les lois de Maurice.",
  "Des applications conviviales proposées à des prix abordables.",
  "Des solutions informatiques sur mesure, adaptées à votre vision, à vos processus et à vos objectifs de croissance.",
  "Logiciels, cloud, gestion documentaire, sécurité, matériel et réseaux : un seul partenaire technologique.",
];

const serviceTextFr: Record<string, { title: string; description: string }> = {
  "enterprise-resource-planning": {
    title: "Progiciel de gestion intégré (ERP)",
    description:
      "Des solutions ERP complètes pour les entreprises qui ont besoin de relier finance, stock, ventes, achats et opérations.",
  },
  pos: {
    title: "Point de vente (POS)",
    description:
      "Un logiciel de point de vente simple et hautement personnalisable pour les petits et moyens commerces, d'un seul magasin à plusieurs points de vente.",
  },
  "payroll-hr-software": {
    title: "Logiciel de paie et RH",
    description:
      "Paie, PAYE, CSG, NSF, bulletins de paie personnalisés, rapports, congés, temps de présence et gestion du personnel.",
  },
  "mobile-application-development": {
    title: "Développement d'applications mobiles",
    description:
      "Des applications mobiles iOS, Android et Windows à coût maîtrisé, pour que vos équipes, vos clients et vos agents terrain travaillent de partout.",
  },
  "web-application-development": {
    title: "Développement d'applications web",
    description:
      "Des plateformes web rapides et faciles à maintenir : portails, tableaux de bord, e-commerce, systèmes internes et services en ligne.",
  },
  "custom-software-development": {
    title: "Développement de logiciels sur mesure",
    description: "Des systèmes de gestion conçus autour de vos processus, de vos utilisateurs et de vos cas particuliers.",
  },
  "cloud-document-management": {
    title: "Cloud et gestion documentaire",
    description:
      "Cloud, hébergement, sauvegarde, licences, mise en œuvre et gestion documentaire à prix abordable, pour les organisations de toutes tailles.",
  },
  "it-security-hardware-networks": {
    title: "Sécurité informatique, matériel et réseaux",
    description:
      "Protection des données, sécurité des infrastructures, conformité, fourniture de matériel et solutions réseau, de bout en bout.",
  },
};

const servicesFr = services.map((service) => ({ ...service, ...serviceTextFr[service.slug] }));

const productDescriptionsFr = [
  "Gestion complète des RH et de la paie : PAYE, CSG, NSF, bulletins de paie personnalisés, rapports, congés, temps de présence et dossiers du personnel.",
  "Un système de point de vente simple et hautement personnalisable pour les PME, d'un seul magasin à un réseau de plusieurs points de vente.",
  "Suivez en temps réel les niveaux de stock, les mouvements, les achats et la valorisation, pour toujours savoir ce que vous avez et où.",
];

const productsFr = products.map((product, index) => ({ ...product, description: productDescriptionsFr[index] }));

const valueCardsFr = [
  {
    title: "Innovation",
    text: "Une technologie pratique qui aide les entreprises à moderniser leurs opérations sans complexité inutile.",
  },
  {
    title: "Prix abordables",
    text: "Des logiciels et services informatiques rentables, pensés pour les budgets réels des entreprises.",
  },
  {
    title: "Personnalisation",
    text: "Des solutions adaptées aux processus, aux utilisateurs et aux objectifs de chaque organisation.",
  },
];

const profileByLang = {
  en: { company, profileHighlights, services, products, valueCards },
  fr: { company: companyFr, profileHighlights: profileHighlightsFr, services: servicesFr, products: productsFr, valueCards: valueCardsFr },
};

/** Company data in the given language: getCompanyProfile(lang).services, .products, etc. */
export function getCompanyProfile(lang: "en" | "fr") {
  return profileByLang[lang];
}
